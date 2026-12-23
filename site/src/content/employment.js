// Jobs, newest first. Texts may contain links: [text](https://...), or [[id]] for another entry.
export default [
  {
    id: 'job-quantstack-director',
    title: 'Technical Director',
    organisation: 'QuantStack',
    location: 'Remote / Paris',
    start: 2026,
    end: null,
    text: 'I have been Technical Director at QuantStack since 2026, and I continue to lead [[sw-emscripten-forge]] as its main author and coordinator.'
  },
  {
    id: 'job-quantstack',
    title: 'Senior Scientific Programmer',
    organisation: 'QuantStack',
    location: 'Remote / Paris',
    start: 2021,
    end: 2026,
    text: 'At QuantStack I worked on running Jupyter and the scientific Python stack in the browser. I wrote [[sw-xeus-lite]], which all xeus-based JupyterLite kernels build on, so Python, C++, R, Fortran and other languages run interactively in the browser. A language is only as useful as its packages, so I designed [[sw-emscripten-forge]], a conda package distribution for WebAssembly. I am still its main author, lead developer and coordinator, and Bloomberg, Safran Tech and others support the project. I also wrote [[sw-pyjs]], the Python runtime for the browser, whose foreign function interface lets Python and JavaScript call each other. All of this is used for teaching, interactive demos and sandboxing: there is nothing to install, all computation happens in the browser, and a static file host is enough. Along the way I worked with Bloomberg, Safran Tech, Cresset and EMBL, and I co-authored a paper on robotics software for education.',
    publications: [ 'fischer2025ros2wasm' ]
  },
  {
    id: 'job-quality-match',
    title: 'Back-End Architect & Lead Developer',
    organisation: 'Quality Match GmbH',
    location: 'Heidelberg',
    start: 2020,
    end: 2021,
    text: 'At Quality Match I was the architect and lead developer of a crowdsourcing platform for annotation work, similar to Amazon Mechanical Turk: many people label data, above all training data for machine learning. I designed and implemented its back end from the ground up. Beyond the back end, I developed methods that turn the noisy labels of many crowd workers into reliable ground truth.'
  },
  {
    id: 'job-embl',
    title: 'Bioinformatician',
    organisation: 'European Molecular Biology Laboratory (EMBL)',
    location: 'Heidelberg',
    start: 2019,
    end: 2020,
    text: 'At EMBL I joined [[sw-kipoi]] after its start and led its development and maintenance. Through this model zoo, the genomics community shares pre-trained deep learning models and reuses them in its own analyses. My work covered the framework as well as the models and their integration. I am a co-author of the Kipoi paper in Nature Biotechnology (2019).',
    publications: [ 'avsec2019kipoi' ]
  },
  {
    id: 'job-heidelberg-engineering',
    title: 'Digital Image Processing Specialist',
    organisation: 'Heidelberg Engineering',
    location: 'Heidelberg',
    start: 2018,
    end: 2019,
    text: 'At Heidelberg Engineering I designed and implemented image processing algorithms for optical coherence tomography (OCT), the 3D imaging of the eye in ophthalmology. The algorithms ship in software for medical applications and medical devices, developed under the standards and regulations of the field, where errors are not an option.'
  },
  {
    id: 'job-uni-heidelberg-research-associate',
    title: 'Research Associate',
    organisation: 'Heidelberg University',
    location: 'Heidelberg',
    start: 2014,
    end: 2018,
    text: 'I did my doctoral research in the group "Image Analysis and Learning" of Prof. Dr. Fred A. Hamprecht, on segmenting neurites in large 3D electron microscopy images with deep learning and discrete optimization. I wrote [[sw-nifty]] and the Carving and Multicut workflows in [[sw-ilastik]].',
    education: [ 'edu-phd' ],
    publications: [ 'beier2018thesis' ]
  },
  {
    id: 'job-uni-heidelberg-student-assistant',
    title: 'Student Research Assistant',
    organisation: 'Heidelberg University',
    location: 'Heidelberg',
    start: 2009,
    end: 2014,
    text: `Alongside my bachelor's and master's studies, I developed research software in the group "Image Analysis and Learning" of Prof. Dr. Fred A. Hamprecht.`,
    education: [ 'edu-bsc', 'edu-msc' ]
  }
];
