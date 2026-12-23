// Publications, newest first. The id is the BibTeX key in cv/bib/publications.bib.
export default [
  {
    id: 'fischer2025ros2wasm',
    title: 'ROS2WASM: Bringing the Robot Operating System to the Web',
    short_title: 'ROS2WASM',
    kind: 'conference',
    year: 2025,
    venue: { name: 'IEEE International Conference on Robotics and Automation (ICRA)', short: 'ICRA' },
    authors: [
      'Fischer, Tobias',
      'Paredes, Isabel',
      'Batchelor, Michael',
      'Beier, Thorsten',
      'Haviland, Jesse',
      'Traversaro, Silvio',
      'Vollprecht, Wolf',
      'Schmitz, Markus',
      'Milford, Michael'
    ],
    links: { pdf: 'https://arxiv.org/pdf/2409.09941' },
    abstract: 'The Robot Operating System (ROS) has become the de facto standard middleware in robotics, widely adopted across domains ranging from education to industrial applications. The RoboStack distribution, a conda-based packaging system for ROS, has extended ROS’s accessibility by facilitating installation across all major operating systems and architectures, integrating seamlessly with scientific tools such as PyTorch and Open3D. This paper presents ROS2WASM, a novel integration of RoboStack with WebAssembly, enabling the execution of ROS 2 and its associated software directly within web browsers, without requiring local installations. ROS2WASM significantly enhances the reproducibility and shareability of research, lowers barriers to robotics education, and leverages WebAssembly’s robust security framework to protect against malicious code. We detail our methodology for cross-compiling ROS 2 packages into WebAssembly, the development of a specialized middleware for ROS 2 communication within browsers, and the implementation of www.ros2wasm.dev, a web platform enabling users to interact with ROS 2 environments. Additionally, we extend support to the Robotics Toolbox for Python and adapt its Swift simulator for browser compatibility. Our work paves the way for unprecedented accessibility in robotics, offering scalable, secure, and reproducible environments that have the potential to transform educational and research paradigms.'
  },
  {
    id: 'bailoni2022gasp',
    title: 'GASP, a generalized framework for agglomerative clustering of signed graphs and its application to instance segmentation',
    short_title: 'GASP',
    kind: 'conference',
    year: 2022,
    venue: { name: 'IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)', short: 'CVPR' },
    authors: [
      'Bailoni, Alberto',
      'Pape, Constantin',
      'Hütsch, Nathan',
      'Wolf, Steffen',
      'Beier, Thorsten',
      'Kreshuk, Anna',
      'Hamprecht, Fred A.'
    ],
    links: {
      pdf: 'https://openaccess.thecvf.com/content/CVPR2022/papers/Bailoni_GASP_a_Generalized_Framework_for_Agglomerative_Clustering_of_Signed_Graphs_CVPR_2022_paper.pdf'
    },
    abstract: 'We propose a theoretical framework that generalizes simple and fast algorithms for hierarchical agglomerative clustering to weighted graphs with both attractive and repulsive interactions between the nodes. This framework defines GASP, a Generalized Algorithm for Signed graph Partitioning1, and allows us to explore many combinations of different linkage criteria and cannot-link constraints. We prove the equivalence of existing clustering methods to some of those combinations and introduce new algorithms for combinations that have not been studied before. We study both theoretical and empirical properties of these combinations and prove that some of these define an ultrametric on the graph. We conduct a systematic comparison of various instantiations of GASP on a large variety of both synthetic and existing signed clustering problems, in terms of accuracy but also efficiency and robustness to noise. Lastly, we show that some of the algorithms included in our framework, when combined with the predictions from a CNN model, result in a simple bottom-up instance segmentation pipeline. Going all the way from pixels to final segments with a simple procedure, we achieve state-of-the-art accuracy on the CREMI 2016 EM segmentation benchmark without requiring domain-specific superpixels.'
  },
  {
    id: 'berg2019ilastik',
    title: 'ilastik: interactive machine learning for (bio)image analysis',
    short_title: 'ilastik',
    kind: 'journal',
    year: 2019,
    venue: { name: 'Nature Methods', short: 'Nature Methods' },
    authors: [
      'Berg, Stuart',         'Kutra, Dominik',
      'Kroeger, Thorben',     'Straehle, Christoph N.',
      'Kausler, Bernhard X.', 'Haubold, Carsten',
      'Schiegg, Martin',      'Ales, Janez',
      'Beier, Thorsten',      'Rudy, Markus',
      'Eren, Kemal',          'Cervantes, Jaime I.',
      'Xu, Buote',            'Beuttenmueller, Fynn',
      'Wolny, Adrian',        'Zhang, Chong',
      'Köthe, Ullrich',       'Hamprecht, Fred A.',
      'Kreshuk, Anna'
    ],
    links: { doi: '10.1038/s41592-019-0582-9' },
    abstract: 'We present ilastik, an easy-to-use interactive tool that brings machine-learning-based (bio)image analysis to end users without substantial computational expertise. It contains pre-defined workflows for image segmentation, object classification, counting and tracking. Users adapt the workflows to the problem at hand by interactively providing sparse training annotations for a nonlinear classifier. ilastik can process data in up to five dimensions (3D, time and number of channels). Its computational back end runs operations on-demand wherever possible, allowing for interactive prediction on data larger than RAM. Once the classifiers are trained, ilastik workflows can be applied to new data from the command line without further user interaction. We describe all ilastik workflows in detail, including three case studies and a discussion on the expected performance.'
  },
  {
    id: 'avsec2019kipoi',
    title: 'The Kipoi repository accelerates community exchange and reuse of predictive models for genomics',
    short_title: 'Kipoi',
    kind: 'journal',
    year: 2019,
    venue: { name: 'Nature Biotechnology', short: 'Nature Biotechnology' },
    authors: [
      'Avsec, Žiga',
      'Kreuzhuber, Roman',
      'Israeli, Johnny',
      'Xu, Nancy',
      'Cheng, Jun',
      'Shrikumar, Avanti',
      'Banerjee, Abhimanyu',
      'Kim, Daniel S.',
      'Beier, Thorsten',
      'Urban, Lara',
      'Kundaje, Anshul',
      'Stegle, Oliver',
      'Gagneur, Julien'
    ],
    links: {
      doi: '10.1038/s41587-019-0140-0',
      pdf: 'https://www.nature.com/articles/s41587-019-0140-0.pdf'
    },  },
  {
    id: 'krasowski2018neuron',
    title: 'Neuron segmentation with high-level biological priors',
    short_title: 'Biological Priors',
    kind: 'journal',
    year: 2018,
    venue: { name: 'IEEE Transactions on Medical Imaging', short: 'IEEE TMI' },
    authors: [
      'Krasowski, Natalya E.',
      'Beier, Thorsten',
      'Knott, Graham W.',
      'Köthe, Ullrich',
      'Hamprecht, Fred A.',
      'Kreshuk, Anna'
    ],
    abstract: 'We present a novel approach to the problem of neuron segmentation in image volumes acquired by an electron microscopy. Existing methods, such as agglomerative or correlation clustering, rely solely on boundary evidence and have problems where such an evidence is lacking (e.g., incomplete staining) or ambiguous (e.g., co-located cell and mitochondria membranes). We investigate if these difficulties can be overcome by means of sparse region appearance cues that differentiate between pre- and postsynaptic neuron segments in mammalian neural tissue. We combine these cues with the traditional boundary evidence in the asymmetric multiway cut (AMWC) model, which simultaneously solves the partitioning and the semantic region labeling problems. We show that AMWC problems over superpixel graphs can be solved to global optimality with a cutting plane approach, and that the introduction of semantic class priors leads to significantly better segmentations.'
  },
  {
    id: 'beier2018thesis',
    title: 'Multicut Algorithms for Neurite Segmentation',
    short_title: 'PhD Thesis',
    kind: 'thesis',
    year: 2018,
    venue: { name: 'Heidelberg University', short: 'Heidelberg University' },
    authors: [ 'Beier, Thorsten' ],
    abstract: 'Correlation clustering, or multicut partitioning is widely used for image segmentation and graph partitioning. Given an undirected edge weighted graph with positive and negative weights, correlation clustering partitions the graph such that the sum of cut edge weights is minimized. Since the optimal number of clusters is automatically chosen, multicut partitioning is well suited for clustering neural structures in EM connectomics datasets where the optimal number of clusters is unknown a-priori. Due to the NP-hardness of optimizing the multicut objective, exact solvers do not scale and approximative solvers often give unsatisfactory results. In chapter 2 we investigate scalable methods for correlation clustering. To this end we define fusion moves for the multicut objective function which iteratively fuses the current and a proposed partitioning and monotonously improves the partitioning. Fusion moves scale to larger datasets, give near optimal solutions and at the same time show state of the art anytime performance. In chapter 3 we generalize the fusion moves frameworks for the lifted multicut objective, a generalization of the multicut objective which can penalize or reward all decompositions of a graph for which any given pair of nodes are in distinct components. The proposed framework scales well to large datasets and has a cutting edge anytime performance. In chapter 4 we propose a framework for automatic segmentation of neural structures in 3D EM connectomics data where a membrane probability is predicted for each pixel with a neural network and superpixels are computed based on this probability map. Finally the superpixels are merged to neurites using the techniques described in chapter 3. The proposed pipeline is validated with an extensive set of experiments and a detailed lesion study. This work substantially narrows the accuracy gap between humans and computers for neurite segmentation. In chapter 5 we summarize the software written for this thesis. The provided implementations for algorithms and techniques described in chapters 2 to 4 and many other algorithms resulted in a software library for graph partitioning, image segmentation and discrete optimization.'
  },
  {
    id: 'beier2017multicut',
    title: 'Multicut brings automated neurite segmentation closer to human performance',
    short_title: 'Multicut',
    featured: true,
    kind: 'journal',
    year: 2017,
    venue: { name: 'Nature Methods', short: 'Nature Methods' },
    authors: [
      'Beier, Thorsten',
      'Pape, Constantin',
      'Rahaman, Nasim',
      'Prange, Timo',
      'Berg, Stuart',
      'Bock, Davi D.',
      'Cardona, Albert',
      'Knott, Graham W.',
      'Plaza, Stephen M.',
      'Scheffer, Louis K.',
      'Köthe, Ullrich',
      'Kreshuk, Anna',
      'Hamprecht, Fred A.'
    ],
    links: { doi: '10.1038/nmeth.4151' },  },
  {
    id: 'pape2017solving',
    title: 'Solving large multicut problems for connectomics via domain decomposition',
    short_title: 'Domain Decomposition',
    kind: 'conference',
    year: 2017,
    venue: { name: 'IEEE International Conference on Computer Vision Workshops (ICCVW)', short: 'ICCVW' },
    authors: [
      'Pape, Constantin',
      'Beier, Thorsten',
      'Li, Peter',
      'Jain, Viren',
      'Bock, Davi D.',
      'Kreshuk, Anna'
    ],
    links: {
      pdf: 'https://openaccess.thecvf.com/content_ICCV_2017_workshops/papers/w1/Pape_Solving_Large_Multicut_ICCV_2017_paper.pdf'
    },
    abstract: 'In this contribution we demonstrate how a Multicut-based segmentation pipeline can be scaled up to datasets of hundreds of Gigabytes in size. Such datasets are prevalent in connectomics, where neuron segmentation needs to be performed across very large electron microscopy image volumes. We show the advantages of a hierarchical blockwise scheme over local stitching strategies and evaluate the performance of different Multicut solvers for the segmentation of the blocks in the hierarchy. We validate the accuracy of our algorithm on a small fully annotated dataset (5×5×5 μm) and demonstrate no significant loss in segmentation quality compared to solving the Multicut problem globally. We evaluate the scalability of the algorithm on a 95×60×60 μm image volume and show that solving the Multicut problem is no longer the bottleneck of the segmentation pipeline.'
  },
  {
    id: 'beier2016efficient',
    title: 'An efficient fusion move algorithm for the minimum cost lifted multicut problem',
    short_title: 'Lifted Multicut',
    kind: 'conference',
    year: 2016,
    venue: { name: 'European Conference on Computer Vision (ECCV)', short: 'ECCV' },
    oral: true,
    authors: [ 'Beier, Thorsten', 'Andres, Bjoern', 'Köthe, Ullrich', 'Hamprecht, Fred A.' ],
    links: { pdf: 'https://link.springer.com/content/pdf/10.1007/978-3-319-46475-6_44.pdf' },
    abstract: 'Many computer vision problems can be cast as an optimization problem whose feasible solutions are decompositions of a graph. The minimum cost lifted multicut problem is such an optimization problem. Its objective function can penalize or reward all decompositions for which any given pair of nodes are in distinct components. While this property has many potential applications, such applications are hampered by the fact that the problem is NP-hard. We propose a fusion move algorithm for computing feasible solutions, better and more efficiently than existing algorithms. We demonstrate this and applications to image segmentation, obtaining a new state of the art for a problem in biological image analysis.'
  },
  {
    id: 'beier2015fusion',
    title: 'Fusion moves for correlation clustering',
    short_title: 'Fusion Moves',
    kind: 'conference',
    year: 2015,
    venue: { name: 'IEEE Conference on Computer Vision and Pattern Recognition (CVPR)', short: 'CVPR' },
    authors: [ 'Beier, Thorsten', 'Hamprecht, Fred A.', 'Kappes, Jörg H.' ],
    links: {
      pdf: 'https://openaccess.thecvf.com/content_cvpr_2015/papers/Beier_Fusion_Moves_for_2015_CVPR_paper.pdf'
    },
    abstract: 'Correlation clustering, or multicut partitioning, is widely used in image segmentation for partitioning an undirected graph or image with positive and negative edge weights such that the sum of cut edge weights is minimized. Due to its NP-hardness, exact solvers do not scale and approximative solvers often give unsatisfactory results. We investigate scalable methods for correlation clustering. To this end we define fusion moves for the correlation clustering problem. Our algorithm iteratively fuses the current and a proposed partitioning which monotonously improves the partitioning and maintains a valid partitioning at all times. Furthermore, it scales to larger datasets, gives near optimal solutions, and at the same time shows a good anytime performance.'
  },
  {
    id: 'krasowski2015improving',
    title: 'Improving 3D EM data segmentation by joint optimization over boundary evidence and biological priors',
    short_title: '3D EM Priors',
    kind: 'conference',
    year: 2015,
    venue: { name: 'IEEE 12th International Symposium on Biomedical Imaging (ISBI)', short: 'ISBI' },
    authors: [
      'Krasowski, Natalya',
      'Beier, Thorsten',
      'Knott, Graham W.',
      'Köthe, Ullrich',
      'Hamprecht, Fred A.',
      'Kreshuk, Anna'
    ],
    abstract: 'We present a new automated neuron segmentation algorithm for isotropic 3D electron microscopy data. We cast the problem into the asymmetric multiway cut framework. The latter combines boundary-based segmentation (clustering) with region-based segmentation (semantic labeling) in a single problem and objective function. This joint formulation allows us to augment local boundary evidence with higherlevel biological priors, such as membership to an axonic or dendritic neurite. Joint optimization enforces consistency between evidence and priors, leading to correct resolution of many difficult boundary configurations. We show experimentally on a FIB/SEM dataset of mouse cortex that the new approach outperforms existing hierarchical segmentation and multicut algorithms which only use boundary evidence.'
  },
  {
    id: 'beier2014cut',
    title: 'Cut, glue & cut: A fast, approximate solver for multicut partitioning',
    short_title: 'Cut, Glue & Cut',
    kind: 'conference',
    year: 2014,
    venue: { name: 'IEEE Conference on Computer Vision and Pattern Recognition (CVPR)', short: 'CVPR' },
    authors: [
      'Beier, Thorsten',
      'Kroeger, Thorben',
      'Kappes, Jörg H.',
      'Köthe, Ullrich',
      'Hamprecht, Fred A.'
    ],
    links: {
      pdf: 'https://openaccess.thecvf.com/content_cvpr_2014/papers/Beier_Cut_Glue__2014_CVPR_paper.pdf'
    },
    abstract: 'Recently, unsupervised image segmentation has become increasingly popular. Starting from a superpixel segmentation, an edge-weighted region adjacency graph is constructed. Amongst all segmentations of the graph, the one which best conforms to the given image evidence, as measured by the sum of cut edge weights, is chosen. Since this problem is NP-hard, we propose a new approximate solver based on the move-making paradigm: first, the graph is recursively partitioned into small regions (cut phase). Then, for any two adjacent regions, we consider alternative cuts of these two regions defining possible moves (glue & cut phase). For planar problems, the optimal move can be found, whereas for non-planar problems, efficient approximations exist. We evaluate our algorithm on published and new benchmark datasets, which we make available here. The proposed algorithm finds segmentations that, as measured by a loss function, are as close to the ground-truth as the global optimum found by exact solvers. It does so significantly faster then existing approximate methods, which is important for large-scale problems.'
  },
  {
    id: 'kroeger2014asymmetric',
    title: 'Asymmetric cuts: Joint image labeling and partitioning',
    short_title: 'Asymmetric Cuts',
    kind: 'conference',
    year: 2014,
    venue: { name: 'German Conference on Pattern Recognition (GCPR)', short: 'GCPR' },
    authors: [
      'Kroeger, Thorben',
      'Kappes, Jörg H.',
      'Beier, Thorsten',
      'Köthe, Ullrich',
      'Hamprecht, Fred A.'
    ],
    abstract: 'For image segmentation, recent advances in optimization make it possible to combine noisy region appearance terms with pairwise terms which can not only discourage, but also encourage label transitions, depending on boundary evidence. These models have the potential to overcome problems such as the shrinking bias. However, with the ability to encourage label transitions comes a different problem: strong boundary evidence can overrule weak region appearance terms to create new regions out of nowhere. While some label classes exhibit strong internal boundaries, such as the background class which is the pool of objects. Other label classes, meanwhile, should be modeled as a single region, even if some internal boundaries are visible. We therefore propose in this work to treat label classes asymmetrically: for some classes, we allow a further partitioning into their constituent objects as supported by boundary evidence; for other classes, further partitioning is forbidden. In our experiments, we show where such a model can be useful for both 2D and 3D segmentation.'
  },
  {
    id: 'kappes2014map',
    title: 'MAP-inference on large scale higher-order discrete graphical models by fusion moves',
    short_title: 'Higher-Order Fusion',
    kind: 'conference',
    year: 2014,
    venue: { name: 'European Conference on Computer Vision (ECCV) Workshops', short: 'ECCV Workshops' },
    authors: [ 'Kappes, Jörg H.', 'Beier, Thorsten', 'Schnörr, Christoph' ],
    links: { pdf: 'https://link.springer.com/content/pdf/10.1007/978-3-319-16181-5_37.pdf' },
    abstract: 'Many computer vision problems can be cast into optimization problems over discrete graphical models also known as Markov or conditional random fields. Standard methods are able to solve those problems quite efficiently. However, problems with huge label spaces and or higher-order structure remain challenging or intractable even for approximate methods. We reconsider the work of Lempitsky et al. 2010 on fusion moves and apply it to general discrete graphical models. We propose two alternatives for calculating fusion moves that outperform the standard in several applications. Our generic software framework allows us to easily use different proposal generators which spans a large class of inference algorithms and thus makes exhaustive evaluation feasible. Because these fusion algorithms can be applied to models with huge label spaces and higher-order terms, they might stimulate and support research of such models which may have not been possible so far due to the lack of adequate inference methods.'
  },
  {
    id: 'yarkony2014parallel',
    title: 'Parallel multicut segmentation via dual decomposition',
    short_title: 'Parallel Multicut',
    kind: 'conference',
    year: 2014,
    venue: {
      name: 'International Workshop on New Frontiers in Mining Complex Patterns (NFMCP)',
      short: 'NFMCP'
    },
    authors: [ 'Yarkony, Julian', 'Beier, Thorsten', 'Baldi, Pierre', 'Hamprecht, Fred A.' ],
    abstract: 'We propose a new outer relaxation of the multicut polytope, along with a dual decomposition approach for correlation clustering and multicut segmentation, for general graphs. Each subproblem is a minimum st-cut problem and can thus be solved efficiently. An optimal reparameterization is found using subgradients and affords a new characterization of the trivial LP relaxation of the multicut problem, as well as informed decoding heuristics. The algorithm we propose for solving the problem distributes the computation and is amenable to a parallel implementation.'
  },
  {
    id: 'andres2012lazy',
    title: 'The lazy flipper: Efficient depth-limited exhaustive search in discrete graphical models',
    short_title: 'Lazy Flipper',
    kind: 'conference',
    year: 2012,
    venue: { name: 'European Conference on Computer Vision (ECCV)', short: 'ECCV' },
    authors: [
      'Andres, Bjoern',
      'Kappes, Jörg H.',
      'Beier, Thorsten',
      'Köthe, Ullrich',
      'Hamprecht, Fred A.'
    ],
    links: { pdf: 'https://link.springer.com/content/pdf/10.1007/978-3-642-33786-4_12.pdf' },
    abstract: 'We propose a new exhaustive search algorithm for optimization in discrete graphical models. When pursued to the full search depth (typically intractable), it is guaranteed to converge to a global optimum, passing through a series of monotonously improving local optima that are guaranteed to be optimal within a given and increasing Hamming distance. For a search depth of 1, it specializes to ICM. Between these extremes, a tradeoffbetween approximation quality and runtime is established. We show this experimentally by improving approximations for the non-submodular models in the MRF benchmark [1] and Decision Tree Fields [2].'
  },
  {
    id: 'andres2012opengm',
    title: 'OpenGM: A C++ library for discrete graphical models',
    short_title: 'OpenGM',
    kind: 'preprint',
    year: 2012,
    venue: { name: 'arXiv', short: 'arXiv' },
    authors: [ 'Andres, Bjoern', 'Beier, Thorsten', 'Kappes, Jörg H.' ],
    links: { url: 'https://arxiv.org/abs/1206.0111', pdf: 'https://arxiv.org/pdf/1206.0111' },
    abstract: 'OpenGM is a C++ template library for defining discrete graphical models and performing inference on these models, using a wide range of state-of-the-art algorithms. No restrictions are imposed on the factor graph to allow for higher-order factors and arbitrary neighborhood structures. Large models with repetitive structure are handled efficiently because (i) functions that occur repeatedly need to be stored only once, and (ii) distinct functions can be implemented differently, using different encodings alongside each other in the same model. Several parametric functions (e.g. metrics), sparse and dense value tables are provided and so is an interface for custom C++ code. Algorithms are separated by design from the representation of graphical models and are easily exchangeable. OpenGM, its algorithms, HDF5 file format and command line tools are modular and extendible.'
  },
  {
    id: 'andres2011probabilistic',
    title: 'Probabilistic image segmentation with closedness constraints',
    short_title: 'Closedness Constraints',
    kind: 'conference',
    year: 2011,
    venue: { name: 'International Conference on Computer Vision (ICCV)', short: 'ICCV' },
    authors: [
      'Andres, Bjoern',
      'Kappes, Jörg H.',
      'Beier, Thorsten',
      'Köthe, Ullrich',
      'Hamprecht, Fred A.'
    ],
    abstract: 'We propose a novel graphical model for probabilistic image segmentation that contributes both to aspects of perceptual grouping in connection with image segmentation, and to globally optimal inference with higher-order graphical models. We represent image partitions in terms of cellular complexes in order to make the duality between connected regions and their contours explicit. This allows us to formulate a graphical model with higher-order factors that represent the requirement that all contours must be closed. The model induces a probability measure on the space of all partitions, concentrated on perceptually meaningful segmentations. We give a complete polyhedral characterization of the resulting global inference problem in terms of the multicut polytope and efficiently compute global optima by a cutting plane method. Competitive results for the Berkeley segmentation benchmark confirm the consistency of our approach.'
  }
];
