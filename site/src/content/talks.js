// Talks, newest first.
export default [
  {
    id: 'talk-pydata-paris-2025',
    title: 'Expanding Programming Language Support in JupyterLite',
    event: 'PyData Paris 2025',
    date: '2025-09-30',
    location: 'Paris, France',
    format: 'talk',
    co_speakers: [ 'Ian Thomas', 'Isabel Paredes', 'Antoine Prouvost' ],
    description: 'How emscripten-forge, a conda-based distribution for WebAssembly, powers JupyterLite kernels for Python (xeus-python), R (xeus-r) and GNU Octave (xeus-octave), plus terminal apps in the browser.',
    links: {
      page: 'https://pretalx.com/pydata-paris-2025/talk/YPGWSD/',
      slides: 'https://isabelparedes.github.io/pydata2025'
    },
    context: [ 'job-quantstack' ],
    software: [ 'sw-emscripten-forge', 'sw-jupyterlite', 'sw-xeus-lite' ]
  },
  {
    id: 'talk-pydata-paris-2024',
    title: 'JupyterLite, Emscripten-forge, Xeus, and Mamba: The computational quartet for in-browser interactive computing',
    event: 'PyData Paris 2024',
    date: '2024-09-25',
    location: 'Paris, France',
    format: 'talk',
    co_speakers: [ 'Jeremy Tuloup', 'Ian Thomas' ],
    description: 'Jupyter running entirely in the browser: WebAssembly kernels, conda packages for Wasm from emscripten-forge, custom deployments, and a preview of R packages and package resolution at runtime.',
    links: { page: 'https://pretalx.com/pydata-paris-2024/talk/LVSPQG/' },
    context: [ 'job-quantstack' ],
    software: [ 'sw-jupyterlite', 'sw-emscripten-forge', 'sw-xeus-lite' ]
  },
  {
    id: 'talk-packagingcon-2023',
    title: 'emscripten-forge, a conda-forge like distribution for wasm in the browser',
    event: 'PackagingCon 2023',
    date: '2023-10-26',
    location: 'Berlin, Germany',
    format: 'lightning-talk',
    description: 'emscripten-forge as a conda-based distribution for WebAssembly: adding Emscripten as a conda platform, and the challenges of packaging for the browser.',
    links: { page: 'https://cfp.packaging-con.org/2023/talk/TGNFGX/' },
    context: [ 'job-quantstack' ],
    software: [ 'sw-emscripten-forge' ]
  },
  {
    id: 'talk-jupytercon-2023-xeus',
    title: 'xeus kernels in the browser',
    event: 'JupyterCon 2023',
    date: '2023-05',
    location: 'Paris, France',
    format: 'talk',
    co_speakers: [ 'Johan Mabille' ],
    description: 'How the architecture of xeus, a native implementation of the Jupyter protocol, enables kernels that run entirely in the browser with WebAssembly, and the roadmap ahead.',
    links: { slides: 'https://derthorsten.github.io/xeus-kernels-browser' },
    context: [ 'job-quantstack' ],
    software: [ 'sw-xeus-lite' ]
  },
  {
    id: 'talk-jupytercon-2023-emscripten-forge',
    title: 'emscripten-forge',
    event: 'JupyterCon 2023',
    date: '2023-05',
    location: 'Paris, France',
    format: 'lightning-talk',
    description: 'A short introduction to emscripten-forge, the conda-forge of WebAssembly.',
    context: [ 'job-quantstack' ],
    software: [ 'sw-emscripten-forge' ]
  },
  {
    id: 'talk-euroscipy-2022-jupyterlite',
    title: 'Interactive Data Science in the browser with JupyterLite and Emscripten Forge',
    event: 'EuroSciPy 2022',
    date: '2022-09-01',
    location: 'Basel, Switzerland',
    format: 'talk',
    co_speakers: [ 'Jeremy Tuloup', 'Martin Renou' ],
    description: 'JupyterLite, a Jupyter distribution that runs in the browser, and how Emscripten and conda-forge make packages with binary extensions such as NumPy, SciPy and scikit-learn installable there.',
    links: { page: 'https://pretalx.com/euroscipy-2022/talk/SYA7GA/' },
    context: [ 'job-quantstack' ],
    software: [ 'sw-jupyterlite', 'sw-emscripten-forge' ]
  },
  {
    id: 'talk-euroscipy-2022-maintainers',
    title: 'Python in the browser',
    event: 'EuroSciPy 2022',
    date: '2022-08-31',
    location: 'Basel, Switzerland',
    format: 'maintainers-track',
    co_speakers: [ 'Roman Yurchak' ],
    description: 'Running Python and scientific packages in the browser with WebAssembly and Emscripten, and the challenges this brings for package maintainers.',
    links: { page: 'https://pretalx.com/euroscipy-2022/talk/QHUSYT/' },
    context: [ 'job-quantstack' ],
    software: [ 'sw-emscripten-forge' ]
  },
  {
    id: 'talk-pydata-global-2021',
    title: 'JupyterLite: Jupyter ❤️ WebAssembly ❤️ Python',
    event: 'PyData Global 2021',
    date: '2021-10-29',
    location: 'Online',
    format: 'talk',
    co_speakers: [ 'Jeremy Tuloup', 'Madhur Tandon', 'Martin Renou' ],
    description: 'JupyterLite, a JupyterLab distribution that runs entirely in the browser: data science with the PyData stack, without installing anything and without a compute backend.',
    links: {
      page: 'https://pydata.org/global2021/schedule/presentation/113/jupyterlite-jupyter-webassembly-python/'
    },
    context: [ 'job-quantstack' ],
    software: [ 'sw-jupyterlite' ]
  },
  {
    id: 'talk-eccv-2016',
    title: 'An Efficient Fusion Move Algorithm for the Minimum Cost Lifted Multicut Problem',
    event: 'ECCV 2016',
    date: '2016-10',
    location: 'Amsterdam, Netherlands',
    format: 'oral',
    description: 'Oral presentation of the paper at the European Conference on Computer Vision (Oral Session 2A: Optimization): a fusion move algorithm that computes good solutions to the NP-hard lifted multicut problem far more efficiently than previous methods.',
    links: {
      page: 'https://videolectures.net/events/eccv2016_amsterdam',
      video: 'https://videolectures.net/videos/eccv2016_beier_efficient_fusion'
    },
    context: [ 'edu-phd' ],
    publication: 'beier2016efficient'
  }
];
