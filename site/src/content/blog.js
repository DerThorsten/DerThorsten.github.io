// Blog posts, newest first.
export default [
  {
    id: 'post-fun-with-forge',
    title: 'Fun with Forge',
    date: '2026-12-17',
    blog: 'emscripten-forge blog',
    url: 'https://emscripten-forge.org/blog/posts/fun_with_forge.html',
    role: 'author',
    description: 'In this blogpost we take Python beyond JupyterLite: with pyjs it runs in plain web pages, web workers, games and reinforcement learning demos, among them pyb2d3, a Kivy app, a pygame snake and webgym.',
    context: [ 'job-quantstack' ],
    software: [ 'sw-pyjs', 'sw-emscripten-forge', 'sw-pyb2d3', 'sw-webgym' ]
  },
  {
    id: 'post-reticulate',
    title: 'Mixed R and Python workflows in the browser with Emscripten-Forge',
    date: '2026-10-07',
    blog: 'emscripten-forge blog',
    url: 'https://emscripten-forge.org/blog/posts/reticulate.html',
    role: 'author',
    description: 'In this blogpost we talk about the R package reticulate and how we made it available in emscripten-forge, so R code running in the browser can call Python.',
    context: [ 'job-quantstack' ],
    software: [ 'sw-emscripten-forge' ]
  },
  {
    id: 'post-mamba-meets-jupyterlite',
    title: 'Mamba meets JupyterLite',
    date: '2022-07-14',
    blog: 'Jupyter Blog',
    url: 'https://blog.jupyter.org/posts/2022/mamba-meets-jupyterlite/',
    role: 'co-author',
    description: 'This blogpost introduces a conda-based distribution for WebAssembly (emscripten-forge) and shows how to deploy scalable computing environments with JupyterLite.',
    context: [ 'job-quantstack' ],
    software: [ 'sw-emscripten-forge', 'sw-jupyterlite' ]
  },
  {
    id: 'post-jupyter-games',
    title: 'Jupyter Games',
    date: '2021-12-14',
    blog: 'Jupyter Blog',
    url: 'https://blog.jupyter.org/posts/2021/jupyter-games/',
    role: 'author',
    description: 'This blogpost shows how simple physics-based games can be implemented in Jupyter notebooks with ipycanvas and the Box2D physics engine.',
    context: [ 'job-quantstack' ],
    software: [ 'sw-pyb2d', 'sw-pyb2d3' ]
  },
  {
    id: 'post-xeus-lite',
    title: 'Xeus-Lite',
    date: '2021-10-25',
    blog: 'Jupyter Blog',
    url: 'https://blog.jupyter.org/posts/2021/xeus-lite/',
    role: 'author',
    description: 'In this blogpost we show how xeus, a C++ library for writing Jupyter kernels, and JupyterLite work together, so that xeus kernels run entirely in the browser.',
    context: [ 'job-quantstack' ],
    software: [ 'sw-xeus-lite', 'sw-jupyterlite' ]
  },
  {
    id: 'post-jupyter-to-the-moon',
    title: 'From Jupyter to the Moon',
    date: '2021-09-24',
    blog: 'Jupyter Blog',
    url: 'https://blog.jupyter.org/posts/2021/from-jupyter-to-the-moon/',
    role: 'author',
    description: 'In this blogpost we introduce xeus-lua, a new Jupyter kernel for Lua, based on xeus.',
    context: [ 'job-quantstack' ],
    software: [ 'sw-xeus-lua', 'sw-xeus-lite' ]
  }
];
