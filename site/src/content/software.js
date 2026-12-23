// Open-source software, roughly newest first. `context`: the job or degree it belongs to.
export default [
  {
    id: 'sw-webgym',
    name: 'webgym',
    description: 'Reinforcement learning live in the browser: agents such as a [lunar lander](https://derthorsten.github.io/webgym/?env=LunarLander&checkpoint=reinforce), [walkers](https://derthorsten.github.io/webgym/?env=Walker&checkpoint=ppo) or a [ragdoll](https://derthorsten.github.io/webgym/?env=Ragdoll&checkpoint=ppo) learn by trial and error in a physics world while you watch. A playful demo of what [[sw-emscripten-forge]] and [[sw-pyjs]] make possible: PyTorch and [[sw-pyb2d3]] running in WebAssembly. There is nothing to install, and all computation happens in the browser.',
    role: [ 'author' ],
    links: {
      website: 'https://derthorsten.github.io/webgym/',
      repo: 'https://github.com/DerThorsten/webgym'
    }
  },
  {
    id: 'sw-pyb2d3',
    name: 'pyb2d3',
    description: 'Python bindings for Box2D v3, the 2D physics engine, and the successor of [[sw-pyb2d]]. Fast even from Python, thanks to a fully vectorized batch API. It also runs in the browser and comes with a sandbox of about 150 examples.',
    role: [ 'author' ],
    links: {
      website: 'https://derthorsten.github.io/pyb2d3/sandbox/',
      repo: 'https://github.com/DerThorsten/pyb2d3'
    }
  },
  {
    id: 'sw-emscripten-forge',
    name: 'emscripten-forge',
    description: 'A conda package distribution for WebAssembly. conda-forge does not (yet) support the emscripten-wasm32 platform; emscripten-forge fills this gap with its own channel of conda packages. Its recipes repository holds the recipes, builds the packages and uploads them to the emscripten-forge channel on prefix.dev.',
    role: [ 'author', 'architect', 'lead-developer' ],
    context: [ 'job-quantstack' ],
    links: {
      website: 'https://emscripten-forge.org',
      repo: 'https://github.com/emscripten-forge/recipes',
      org: 'https://github.com/emscripten-forge'
    },
    contribution: 'Overall design, implementation, coordination and maintenance of the distribution.',
    enables: [
      'Interactive demos in the browser, as notebooks or REPLs: nothing to install, and a static file host is enough.',
      'Compiling and running C++ code directly in the browser.',
      'Using Numba, a JIT compiler for Python, in the browser.',
      'Similar compiled tools and libraries that normally need a native installation.'
    ],
    recognition: 'Used by many software projects, in particular through JupyterLite.'
  },
  {
    id: 'sw-pyjs',
    name: 'pyjs',
    description: 'A Python runtime for the browser with a foreign function interface between Python and JavaScript: Python can call JavaScript and JavaScript can call Python. It uses the conda packages from [[sw-emscripten-forge]], among them PyTorch, Numba and JAX.',
    role: [ 'author', 'lead-developer' ],
    context: [ 'job-quantstack' ],
    links: {
      website: 'https://emscripten-forge.github.io/pyjs/',
      repo: 'https://github.com/emscripten-forge/pyjs'
    },
    contribution: 'Initiated the project and lead its development.'
  },
  {
    id: 'sw-xeus-lite',
    name: 'xeus-lite',
    description: 'A middleware for [xeus](https://github.com/jupyter-xeus/xeus), the C++ implementation of the Jupyter kernel protocol. It lets xeus-based kernels run in the browser with WebAssembly, in JupyterLite and without a kernel server. Every xeus kernel in the browser builds on it, among them [xeus-python](https://jupyter-xeus.github.io/xeus-python/), [xeus-r](https://jupyter.org/try-jupyter/lab/index.html?path=notebooks/r.ipynb), [xeus-cpp](https://compiler-research.org/xeus-cpp-wasm/lab/index.html), [xeus-lfortran](https://notebook.link/@anutosh491/fortran), [xeus-octave](https://jupyter-xeus.github.io/xeus-octave/lab/?path=xeus-octave-wasm.ipynb), [xeus-sqlite](https://jupyter-xeus.github.io/xeus-sqlite/lab/index.html?path=Simple+operations.ipynb) and [[sw-xeus-lua]].',
    role: [ 'author' ],
    context: [ 'job-quantstack' ],
    links: { repo: 'https://github.com/jupyter-xeus/xeus-lite' },
    contribution: 'Initiated and implemented the project.',
    recognition: '[Try Jupyter](https://jupyter.org/try-jupyter/), the JupyterLite deployment of jupyter.org, ships many xeus-based kernels. The kernels for [C++](https://blog.jupyter.org/posts/2025/c-in-jupyter-interpreting-c-in-the-web/), [Octave](https://blog.jupyter.org/posts/2025/gnu-octave-meets-jupyterlite-compute-anywhere-anytime/) and [Fortran](https://blog.jupyter.org/posts/2026/from-punch-cards-to-the-browser-fortran-comes-to-jupyterlite/) were presented on the Jupyter blog.'
  },
  {
    id: 'sw-notebook-link',
    name: 'notebook.link',
    description: 'A service for sharing and running notebooks instantly in the browser, without a kernel server.',
    role: [ 'contributor' ],
    context: [ 'job-quantstack' ],
    links: { website: 'https://notebook.link' },
    contribution: 'The package infrastructure behind it, through emscripten-forge.'
  },
  {
    id: 'sw-xeus-lua',
    name: 'xeus-lua',
    description: 'A Jupyter kernel for the Lua programming language, based on xeus.',
    role: [ 'author' ],
    context: [ 'job-quantstack' ],
    links: { repo: 'https://github.com/jupyter-xeus/xeus-lua' }
  },
  {
    id: 'sw-pyb2d',
    name: 'pyb2d',
    description: 'Python bindings for the Box2D physics engine and LiquidFun, built with pybind11, and used for games in Jupyter notebooks. Its successor is [[sw-pyb2d3]].',
    role: [ 'author' ],
    context: [ 'job-quantstack' ],
    links: { repo: 'https://github.com/pyb2d/pyb2d' }
  },
  {
    id: 'sw-jupyterlite',
    name: 'JupyterLite',
    description: 'A JupyterLab distribution that runs entirely in the browser.',
    role: [ 'contributor' ],
    context: [ 'job-quantstack' ],
    links: { repo: 'https://github.com/jupyterlite/jupyterlite' },
    contribution: 'Kernels, integration of emscripten-forge packages, and a unified way of using xeus kernels.',
    recognition: 'Used in education and research for browser-based Jupyter environments.'
  },
  {
    id: 'sw-kipoi',
    name: 'Kipoi',
    description: 'A repository of trained predictive models for genomics.',
    role: [ 'lead-developer' ],
    context: [ 'job-embl' ],
    links: { repo: 'https://github.com/kipoi/kipoi', website: 'https://kipoi.org' },
    contribution: 'Led the development, including models and their integration; co-author of the Nature Biotechnology paper.',
    recognition: 'Used in various genomics research projects; the project is now sunsetted.',
    publications: [ 'avsec2019kipoi' ]
  },
  {
    id: 'sw-ilastik',
    name: 'ilastik',
    description: 'Interactive machine learning for (bio)image analysis: segment, classify and track objects in microscopy images without writing code.',
    role: [ 'contributor' ],
    context: [ 'edu-phd' ],
    links: { website: 'https://www.ilastik.org', repo: 'https://github.com/ilastik/ilastik' },
    contribution: 'The Carving and Multicut workflows: interactive segmentation of 3D objects with a few seeds, and boundary-based segmentation with the multicut.',
    publications: [ 'berg2019ilastik' ]
  },
  {
    id: 'sw-nifty',
    name: 'Nifty',
    description: 'A library for discrete optimization in computer vision.',
    role: [ 'author' ],
    context: [ 'edu-phd' ],
    links: { repo: 'https://github.com/DerThorsten/nifty' },
    contribution: 'Implemented and tested optimization algorithms for image segmentation.',
    recognition: 'Used in multiple publications on microscopy image analysis.'
  },
  {
    id: 'sw-vigra',
    name: 'VIGRA',
    description: 'A library for image analysis and computer vision.',
    role: [ 'contributor' ],
    context: [ 'edu-msc' ],
    links: { repo: 'https://github.com/ukoethe/vigra' },
    contribution: "Implemented graph-based image analysis as part of the master's thesis."
  },
  {
    id: 'sw-opengm',
    name: 'OpenGM2',
    description: 'A C++ library for discrete graphical models and inference algorithms.',
    role: [ 'author' ],
    context: [ 'edu-bsc', 'edu-msc' ],
    links: { repo: 'https://github.com/opengm/opengm' },
    publications: [ 'andres2012opengm' ]
  }
];
