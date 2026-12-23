// Thin wrapper around Box2D (C++ compiled to WebAssembly via box2d-wasm), shared
// by the bubbles and the racetrack. World units are metres, y points down like the
// screen, and PPM converts between metres and pixels.
//
// Box2D copies the small structs we pass (vectors, defs, shapes), so they are
// freed right after use (`temp`) to avoid leaking Wasm memory.

import Box2DFactory from 'box2d-wasm';

export const PPM = 40; // pixels per metre

let modulePromise = null;
const loadBox2D = () => (modulePromise ??= Box2DFactory());

export async function createWorld({ gravity = [0, 0] } = {}) {
  const B = await loadBox2D();
  const {
    b2World, b2Vec2, b2BodyDef, b2PolygonShape, b2CircleShape, b2FixtureDef,
    b2WheelJointDef, b2WheelJoint, b2MouseJointDef, b2MouseJoint, b2_dynamicBody, b2_staticBody,
    castObject, destroy,
  } = B;

  const world = new b2World(new b2Vec2(gravity[0], gravity[1]));
  const vec = (x, y) => new b2Vec2(x, y);
  function temp(objs, fn) {
    try { return fn(); } finally { objs.forEach(destroy); }
  }

  function body({ x = 0, y = 0, angle = 0, dynamic = true, damping = 0, angularDamping = 0, fixedRotation = false, bullet = false } = {}) {
    const bd = new b2BodyDef();
    const pos = vec(x, y);
    bd.set_type(dynamic ? b2_dynamicBody : b2_staticBody);
    bd.set_position(pos);
    bd.set_angle(angle);
    bd.set_linearDamping(damping);
    bd.set_angularDamping(angularDamping);
    bd.set_fixedRotation(fixedRotation);
    bd.set_bullet(bullet);
    return temp([bd, pos], () => world.CreateBody(bd));
  }

  function fixture(b, shape, { density = 1, friction = 0.5, restitution = 0.1, sensor = false } = {}) {
    const fd = new b2FixtureDef();
    fd.set_shape(shape);
    fd.set_density(density);
    fd.set_friction(friction);
    fd.set_restitution(restitution);
    fd.set_isSensor(sensor);
    temp([shape, fd], () => b.CreateFixture(fd));
  }

  /** Add a box (half sizes hw, hh, centred at cx, cy relative to the body). */
  function box(b, hw, hh, cx = 0, cy = 0, angle = 0, props) {
    const shape = new b2PolygonShape();
    const c = vec(cx, cy);
    shape.SetAsBox(hw, hh, c, angle);
    destroy(c);
    fixture(b, shape, props);
  }

  function circle(b, r, props) {
    const shape = new b2CircleShape();
    shape.set_m_radius(r);
    fixture(b, shape, props);
  }

  /** A wheel joint (suspension + motor) between a chassis and a wheel. */
  function wheel(chassis, wheelBody, { x, y, stiffness, damping, maxTorque }) {
    const jd = new b2WheelJointDef();
    const anchor = vec(x, y);
    const axis = vec(0, 1);
    jd.Initialize(chassis, wheelBody, anchor, axis);
    jd.set_enableMotor(true);
    jd.set_maxMotorTorque(maxTorque);
    jd.set_stiffness(stiffness);
    jd.set_damping(damping);
    return temp([jd, anchor, axis], () => castObject(world.CreateJoint(jd), b2WheelJoint));
  }

  /**
   * Drag `b` with a mouse joint: a soft spring that pulls the body towards a target
   * point (metres). `anchor` is any static body. Returns {move(x, y), end()}.
   */
  function drag(anchor, b, x, y, { hz = 5, ratio = 0.7, maxForce = 600 } = {}) {
    const mass = b.GetMass();
    const omega = 2 * Math.PI * hz;
    const md = new b2MouseJointDef();
    const target = vec(x, y);
    md.set_bodyA(anchor);
    md.set_bodyB(b);
    md.set_target(target);
    md.set_maxForce(maxForce * mass);
    md.set_stiffness(mass * omega * omega);
    md.set_damping(2 * mass * ratio * omega);
    const joint = temp([md, target], () => castObject(world.CreateJoint(md), b2MouseJoint));
    b.SetAwake(true);
    let alive = true;
    return {
      move(tx, ty) {
        if (!alive) return;
        const t = vec(tx, ty);
        joint.SetTarget(t);
        destroy(t);
      },
      end() {
        if (!alive) return;
        alive = false;
        world.DestroyJoint(joint);
      },
    };
  }

  return {
    world,
    body,
    box,
    circle,
    wheel,
    drag,
    remove: (b) => world.DestroyBody(b),
    force(b, fx, fy) { const f = vec(fx, fy); b.ApplyForceToCenter(f, true); destroy(f); },
    impulse(b, ix, iy) { const f = vec(ix, iy); b.ApplyLinearImpulseToCenter(f, true); destroy(f); },
    setVelocity(b, x, y) { const v = vec(x, y); b.SetLinearVelocity(v); destroy(v); },
    setPosition(b, x, y, angle = b.GetAngle()) { const p = vec(x, y); b.SetTransform(p, angle); destroy(p); b.SetAwake(true); },
    // More solver iterations than Box2D's default, so piles (bubbles on phones) stay solid.
    step: (dt) => world.Step(dt, 10, 8),
    /** Free the whole world (all bodies and joints) in Wasm memory. */
    dispose: () => destroy(world),
  };
}
