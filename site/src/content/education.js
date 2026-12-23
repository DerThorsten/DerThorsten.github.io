// Degrees, newest first.
export default [
  {
    id: 'edu-phd',
    degree: 'PhD in Computer Science',
    institution: 'Heidelberg University',
    location: 'Heidelberg',
    start: 2014,
    end: 2018,
    thesis: { type: 'Thesis', title: 'Multicut Algorithms for Neurite Segmentation' },
    text: 'In my PhD I combined discrete optimization, deep learning and image processing to analyse 3D electron microscopy images of brain tissue. I published in leading journals and at top-tier conferences, including two papers in Nature Methods (one as first author) and an oral at ECCV.',
    publications: [
      'beier2017multicut',
      'bailoni2022gasp',
      'beier2018thesis',
      'krasowski2018neuron',
      'berg2019ilastik',
      'pape2017solving',
      'beier2016efficient',
      'beier2015fusion',
      'krasowski2015improving',
      'beier2014cut'
    ]
  },
  {
    id: 'edu-msc',
    degree: 'M.Sc. in Computer Science',
    institution: 'Heidelberg University',
    location: 'Heidelberg',
    start: 2011,
    end: 2014,
    thesis: { type: "Master's thesis", title: 'Graph Based Image Analysis' },
    text: "I studied computer science with a focus on graph-based image analysis and combinatorial optimization. For my master's thesis I implemented algorithms for graph-based image analysis in [[sw-vigra]]. I also developed a new algorithm for the multicut problem, published as first author at CVPR; follow-up work appeared at CVPR and ECCV.",
    publications: [
      'beier2014cut',
      'kroeger2014asymmetric',
      'kappes2014map',
      'yarkony2014parallel',
      'andres2012lazy'
    ]
  },
  {
    id: 'edu-bsc',
    degree: 'B.Sc. in Physics',
    institution: 'Heidelberg University',
    location: 'Heidelberg',
    start: 2007,
    end: 2011,
    thesis: {
      type: "Bachelor's thesis",
      title: 'Efficient Representation of Factor Graphs for Optimization on Graphical Models'
    },
    text: "I studied physics with a focus on image processing, combinatorial optimization and graphical models. For my bachelor's thesis I designed and implemented [[sw-opengm]], a C++ library for optimization on discrete graphical models. I am a co-author of a paper at ICCV.",
    publications: [ 'andres2012opengm', 'andres2011probabilistic' ]
  }
];
