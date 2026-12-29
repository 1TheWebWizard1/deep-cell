// Expansion pack: new prompts append after the original 44, preserving historical question IDs.
const EXTRA_PROMPTS = [
  [
    "cell",
    "Name a microscopy method",
    "Cite une technique de microscopie",
    "Light microscopy/Microscopie optique/optical microscopy;Electron microscopy/Microscopie électronique/em\nFluorescence microscopy/Microscopie à fluorescence;Confocal microscopy/Microscopie confocale;Scanning electron microscopy/Microscopie électronique à balayage/sem/meb;Transmission electron microscopy/Microscopie électronique en transmission/tem/met\nPhase contrast microscopy/Microscopie à contraste de phase/phase contrast;Dark field microscopy/Microscopie à fond noir/darkfield;Bright field microscopy/Microscopie en champ clair/brightfield;Polarized light microscopy/Microscopie en lumière polarisée\nDifferential interference contrast/Microscopie à contraste interférentiel différentiel/dic/nomarski;Atomic force microscopy/Microscopie à force atomique/afm;Two-photon microscopy/Microscopie biphotonique/two photon\nLight-sheet microscopy/Microscopie à feuille de lumière/lightsheet;Total internal reflection fluorescence/Microscopie de fluorescence par réflexion totale interne/tirf;Stimulated emission depletion/Microscopie à déplétion par émission stimulée/sted\nStructured illumination microscopy/Microscopie à illumination structurée/sim;Photoactivated localization microscopy/Microscopie à localisation photoactivée/palm;Stochastic optical reconstruction microscopy/Microscopie à reconstruction optique stochastique/storm;Cryo-electron tomography/Cryotomographie électronique/cryo-et",
    "STED microscopy uses controlled stimulated emission to narrow the fluorescent region that contributes to an image.",
    "La microscopie STED réduit la zone fluorescente contribuant à l'image grâce à l'émission stimulée."
  ],
  [
    "cell",
    "Name a molecule or protein involved in cellular signal transduction",
    "Cite une molécule ou protéine impliquée dans la transduction d'un signal cellulaire",
    "Calcium/Calcium/ca2+/ca;Cyclic AMP/AMP cyclique/camp/ampc\nG protein/Protéine G/g proteins;Protein kinase/Protéine kinase/kinase;Receptor/Récepteur\nRas;MAP kinase/MAP kinase/mapk/erk;Protein kinase A/Protéine kinase A/pka;Protein kinase C/Protéine kinase C/pkc;Cyclic GMP/GMP cyclique/cgmp/gmpc;Calmodulin/Calmoduline\nPhospholipase C/Phospholipase C/plc;Inositol trisphosphate/Inositol triphosphate/ip3;Diacylglycerol/Diacylglycérol/dag;Adenylyl cyclase/Adénylate cyclase/adenylate cyclase;JAK;STAT;Akt\nGrb2;SOS;PI3K;Raf;MEK;GSK3\nBeta-arrestin/Bêta-arrestine/arrestin;RGS protein/Protéine RGS/rgs;SH2 domain-containing phosphatase 2/Phosphatase SHP2/shp2/ptpn11;EPAC;Phosphodiesterase 4/Phosphodiestérase 4/pde4;Calcineurin/Calcineurine",
    "Calmodulin binds calcium ions and couples changes in intracellular calcium to the activity of target proteins.",
    "La calmoduline fixe les ions calcium et relie les variations du calcium intracellulaire à l'activité de protéines cibles."
  ],
  [
    "gene",
    "Name a molecular method used to study DNA or gene expression",
    "Cite une méthode moléculaire permettant d'étudier l'ADN ou l'expression des gènes",
    "PCR/Réaction de polymérisation en chaîne/polymerase chain reaction;DNA sequencing/Séquençage ADN/sequencing/sequencage\nGel electrophoresis/Électrophorèse sur gel/electrophoresis;DNA cloning/Clonage ADN/cloning;Reverse transcription PCR/RT-PCR/rtpcr;Quantitative PCR/PCR quantitative/qpcr\nSouthern blot/Hybridation Southern/southern;Northern blot/Hybridation Northern/northern;Sanger sequencing/Séquençage Sanger/sanger;DNA microarray/Puce à ADN/microarray;RNA sequencing/Séquençage ARN/rna-seq/rnaseq\nFluorescence in situ hybridization/Hybridation in situ en fluorescence/fish;Next generation sequencing/Séquençage à haut débit/ngs;Reporter gene assay/Test de gène rapporteur/reporter assay;Restriction fragment length polymorphism/Polymorphisme de longueur des fragments de restriction/rflp\nChromatin immunoprecipitation/Immunoprécipitation de chromatine/chip;Bisulfite sequencing/Séquençage au bisulfite;Digital PCR/PCR digitale/dpcr;Single-cell RNA sequencing/Séquençage ARN unicellulaire/scrnaseq\nATAC-seq/ATAC-seq/atacseq;ChIP-seq/ChIP-seq/chipseq;Hi-C/Hi-C/hic;RNA in situ hybridization/Hybridation ARN in situ/rna ish;Ribosome profiling/Profilage des ribosomes/ribo-seq/riboseq",
    "Ribosome profiling maps RNA fragments protected by translating ribosomes, helping reveal which sequences are being translated.",
    "Le profilage des ribosomes cartographie les fragments d'ARN protégés par les ribosomes en traduction, révélant quelles séquences sont traduites."
  ],
  [
    "gene",
    "Name a mechanism or regulatory element that controls gene expression",
    "Cite un mécanisme ou élément de régulation de l'expression des gènes",
    "Transcription factor/Facteur de transcription;Promoter/Promoteur\nEnhancer/Amplificateur/enhancer sequence;Repressor/Répresseur;DNA methylation/Méthylation de l'ADN;Histone acetylation/Acétylation des histones\nSilencer/Séquence répressive/silenceur;MicroRNA/MicroARN/mirna;Alternative splicing/Épissage alternatif;RNA degradation/Dégradation de l'ARN;Histone methylation/Méthylation des histones\nInsulator/Isolateur/insulator element;Chromatin remodeling/Remodelage de la chromatine;RNA interference/Interférence ARN/rnai;Riboswitch/Ribocommutateur/riboswitch;Attenuation/Atténuation\nNonsense-mediated decay/Dégradation des ARNm à codon stop prématuré/nmd;Translational repression/Répression traductionnelle;Genomic imprinting/Empreinte génomique;Long noncoding RNA/ARN long non codant/lncrna\nAlternative polyadenylation/Polyadénylation alternative/apa;RNA editing/Édition de l'ARN;Histone ubiquitination/Ubiquitination des histones;Transcriptional pausing/Pause transcriptionnelle;RNA localization/Localisation de l'ARN",
    "Alternative polyadenylation can change the length of an mRNA's 3′ untranslated region, altering the sites available to regulators.",
    "La polyadénylation alternative peut modifier la longueur de la région 3′ non traduite de l'ARNm, et donc les sites disponibles pour ses régulateurs."
  ],
  [
    "meta",
    "Name a molecule, enzyme or complex involved in mitochondrial oxidative phosphorylation",
    "Cite une molécule, enzyme ou complexe impliqué dans la phosphorylation oxydative mitochondriale",
    "ATP;Oxygen/Oxygène/o2\nNADH;ADP;ATP synthase/ATP synthase/complex v/complexe v/complexe 5/complex 5\nNADH dehydrogenase/NADH déshydrogénase/complex i/complexe i/complex 1/complexe 1;Succinate dehydrogenase/Succinate déshydrogénase/sdh/complex ii/complexe ii/complex 2/complexe 2;Ubiquinone/Ubiquinone/coenzyme q/coq/q10;Cytochrome c oxidase/Cytochrome c oxydase/complex iv/complexe iv/complex 4/complexe 4;Cytochrome c\nCytochrome bc1 complex/Complexe cytochrome bc1/complex iii/complexe iii/complex 3/complexe 3;FADH2;Proton/Proton/h+;Inorganic phosphate/Phosphate inorganique/pi;NAD+\nCardiolipin/Cardiolipine;Adenine nucleotide translocase/Translocase des nucléotides adényliques/ant;Phosphate carrier/Transporteur de phosphate;Cytochrome a;Ubiquinol;Cytochrome b\nFMN/Flavine mononucléotide/flavin mononucleotide;Iron-sulfur cluster/Centre fer-soufre/fe-s cluster/fe-s;Rieske iron-sulfur protein/Protéine fer-soufre de Rieske/rieske;Cytochrome c1;Copper center CuA/Centre cuivre CuA/cua",
    "The Rieske iron-sulfur protein transfers an electron within complex III during the Q cycle.",
    "La protéine fer-soufre de Rieske transfère un électron au sein du complexe III lors du cycle Q."
  ],
  [
    "meta",
    "Name a molecule or enzyme involved in fatty-acid metabolism",
    "Cite une molécule ou enzyme du métabolisme des acides gras",
    "Fatty acid/Acide gras;Acetyl-CoA/Acétyl-CoA/acetyl coa\nCarnitine;Acyl-CoA/Acyl-CoA/acyl coa;Fatty acid synthase/Acide gras synthase/fas\nAcetyl-CoA carboxylase/Acétyl-CoA carboxylase/acc;Malonyl-CoA/Malonyl-CoA/malonyl coa;Carnitine palmitoyltransferase I/Carnitine palmitoyltransférase I/cpt1/cpt i;Acyl-CoA dehydrogenase/Acyl-CoA déshydrogénase\nEnoyl-CoA hydratase/Énoyl-CoA hydratase;3-hydroxyacyl-CoA dehydrogenase/3-hydroxyacyl-CoA déshydrogénase;Thiolase/Thiolase/beta ketothiolase;Carnitine palmitoyltransferase II/Carnitine palmitoyltransférase II/cpt2/cpt ii;Acyl-CoA synthetase/Acyl-CoA synthétase/thiokinase\nCarnitine-acylcarnitine translocase/Translocase carnitine-acylcarnitine/cact;Stearoyl-CoA desaturase/Stéaroyl-CoA désaturase/scd;Acyl carrier protein/Protéine porteuse d'acyle/acp;Acylcarnitine;Electron-transferring flavoprotein/Flavoprotéine de transfert d'électrons/etf\nEnoyl-CoA isomerase/Énoyl-CoA isomérase;2,4-dienoyl-CoA reductase/2,4-diénoyl-CoA réductase;Acyl-CoA oxidase/Acyl-CoA oxydase/acox;ATP citrate lyase/ATP citrate lyase/acly;Propionyl-CoA carboxylase/Propionyl-CoA carboxylase/pcc",
    "Unsaturated fatty acids sometimes require auxiliary enzymes, such as enoyl-CoA isomerase, before their intermediates can re-enter beta-oxidation.",
    "Les acides gras insaturés nécessitent parfois des enzymes auxiliaires, comme l'énoyl-CoA isomérase, avant que leurs intermédiaires rejoignent la bêta-oxydation."
  ],
  [
    "body",
    "Name an anatomical structure of the human respiratory system",
    "Cite une structure anatomique du système respiratoire humain",
    "Lung/Poumon;Trachea/Trachée\nBronchus/Bronche/bronchi;Alveolus/Alvéole/alveoli;Nose/Nez;Larynx\nBronchiole;Pharynx;Diaphragm/Diaphragme;Pleura/Plèvre;Epiglottis/Épiglotte\nNasal cavity/Cavité nasale;Nasopharynx/Nasopharynx;Oropharynx/Oropharynx;Vocal fold/Corde vocale/vocal cords;Pulmonary artery/Artère pulmonaire\nTerminal bronchiole/Bronchiole terminale;Respiratory bronchiole/Bronchiole respiratoire;Alveolar duct/Canal alvéolaire;Alveolar sac/Sac alvéolaire;Carina/Carène trachéale\nAlveolar septum/Septum alvéolaire;Cricoid cartilage/Cartilage cricoïde;Arytenoid cartilage/Cartilage aryténoïde;Costodiaphragmatic recess/Récessus costo-diaphragmatique;Hilum of lung/Hile pulmonaire/hilum/hile",
    "Respiratory bronchioles mark the transition from air conduction to regions where gas exchange can occur.",
    "Les bronchioles respiratoires marquent la transition entre conduction de l'air et régions où des échanges gazeux peuvent avoir lieu."
  ],
  [
    "body",
    "Name a protein, ion or cell component involved in human hemostasis",
    "Cite une protéine, un ion ou un élément cellulaire impliqué dans l'hémostase humaine",
    "Platelet/Plaquette/thrombocyte;Fibrin/Fibrine\nFibrinogen/Fibrinogène/factor i/facteur i/factor 1/facteur 1;Thrombin/Thrombine/factor iia/facteur iia;Calcium/Calcium/ca2+/ca/factor iv/facteur iv\nProthrombin/Prothrombine/factor ii/facteur ii/factor 2/facteur 2;Von Willebrand factor/Facteur de von Willebrand/vwf;Tissue factor/Facteur tissulaire/factor iii/facteur iii/factor 3/facteur 3;Collagen/Collagène\nFactor VIII/Facteur VIII/factor 8/facteur 8;Factor IX/Facteur IX/factor 9/facteur 9;Factor X/Facteur X/factor 10/facteur 10;Factor VII/Facteur VII/factor 7/facteur 7;Factor V/Facteur V/factor 5/facteur 5\nFactor XI/Facteur XI/factor 11/facteur 11;Factor XII/Facteur XII/factor 12/facteur 12;Factor XIII/Facteur XIII/factor 13/facteur 13;Plasmin/Plasmine;Plasminogen/Plasminogène\nAntithrombin/Antithrombine;Thrombomodulin/Thrombomoduline;Protein C/Protéine C;Protein S/Protéine S;Tissue plasminogen activator/Activateur tissulaire du plasminogène/tpa;Tissue factor pathway inhibitor/Inhibiteur de la voie du facteur tissulaire/tfpi",
    "Factor XIII stabilizes a fibrin clot by introducing covalent cross-links between fibrin molecules.",
    "Le facteur XIII stabilise le caillot de fibrine en créant des liaisons covalentes entre les molécules de fibrine."
  ],
  [
    "micro",
    "Name a genus of fungi",
    "Cite un genre de champignon",
    "Saccharomyces;Candida\nPenicillium;Aspergillus;Agaricus\nRhizopus;Mucor;Cryptococcus;Fusarium;Trichophyton\nPleurotus;Amanita;Morchella;Neurospora;Alternaria;Malassezia\nSchizosaccharomyces;Ustilago;Puccinia;Botrytis;Claviceps;Pneumocystis\nChytridium;Sporothrix;Talaromyces;Histoplasma;Glomus;Trametes;Lentinula",
    "Schizosaccharomyces divides by fission rather than the budding typical of Saccharomyces cerevisiae.",
    "Schizosaccharomyces se divise par fission, contrairement au bourgeonnement caractéristique de Saccharomyces cerevisiae."
  ],
  [
    "micro",
    "Name a genus of parasitic unicellular eukaryotes",
    "Cite un genre d'eucaryotes unicellulaires parasites",
    "Plasmodium;Giardia\nToxoplasma;Trypanosoma;Leishmania\nEntamoeba;Trichomonas;Cryptosporidium;Babesia\nBalantioides/Balantidium;Hepatozoon;Leucocytozoon;Cyclospora\nCystoisospora;Theileria;Eimeria;Sarcocystis\nDientamoeba;Haemoproteus;Neospora;Hammondia;Tritrichomonas;Haemogregarina",
    "Giardia is a unicellular eukaryote, not a bacterium; its nucleus and cytoskeleton help distinguish these groups.",
    "Giardia est un eucaryote unicellulaire et non une bactérie ; son noyau et son cytosquelette permettent notamment de distinguer ces groupes."
  ],
  [
    "life",
    "Name a biome or natural ecosystem",
    "Cite un biome ou un écosystème naturel",
    "Forest/Forêt;Desert/Désert\nOcean/Océan;Lake/Lac;Grassland/Prairie;River/Rivière\nTropical rainforest/Forêt tropicale humide;Savanna/Savane;Tundra/Toundra;Boreal forest/Forêt boréale/taiga;Coral reef/Récif corallien\nTemperate deciduous forest/Forêt tempérée caducifoliée;Mangrove;Estuary/Estuaire;Wetland/Zone humide;Salt marsh/Marais salé\nMediterranean shrubland/Végétation méditerranéenne/chaparral;Kelp forest/Forêt de kelp;Peat bog/Tourbière;Seagrass meadow/Herbier marin;Alpine meadow/Prairie alpine\nHydrothermal vent ecosystem/Écosystème des sources hydrothermales/hydrothermal vent;Cold seep/Suintement froid;Cloud forest/Forêt de nuages;Cerrado;Páramo/Paramo;Puna;Intertidal rock pool/Mare résiduelle intertidale/rock pool",
    "Hydrothermal-vent ecosystems can be sustained by primary producers using chemical energy rather than sunlight.",
    "Les écosystèmes des sources hydrothermales peuvent être alimentés par des producteurs primaires utilisant l'énergie chimique plutôt que la lumière."
  ],
  [
    "life",
    "Name a structure or process involved in flowering plant reproduction",
    "Cite une structure ou un processus de la reproduction des plantes à fleurs",
    "Flower/Fleur;Pollen\nSeed/Graine;Fruit;Ovary/Ovaire;Stamen/Étamine;Pollination/Pollinisation\nAnther/Anthère;Stigma/Stigmate;Style;Ovule;Fertilization/Fécondation\nPollen tube/Tube pollinique;Double fertilization/Double fécondation;Embryo sac/Sac embryonnaire;Endosperm/Albumen;Carpel/Carpelle;Filament/Filet\nMegaspore/Mégaspore;Microspore;Integument/Tégument;Nucellus/Nucelle;Micropyle;Sporopollenin/Sporopollénine\nSynergid/Synergide;Antipodal cell/Cellule antipodale/antipodale;Tapetum/Tapis de l'anthère/tapis nourricier;Central cell/Cellule centrale;Generative cell/Cellule génératrice;Dehiscence/Déhiscence",
    "In double fertilization, one sperm cell contributes to the zygote while another fertilizes the central cell, forming the endosperm.",
    "Lors de la double fécondation, un gamète mâle participe au zygote tandis que l'autre féconde la cellule centrale, à l'origine de l'albumen."
  ]
];
const EXTRA_INSIGHTS = [
  [
    "What limits the resolution of ordinary light microscopy?",
    "Diffraction limits how closely spaced two objects can be and still be distinguishable.",
    "Qu'est-ce qui limite la résolution d'un microscope optique classique ?",
    "La diffraction limite la distance minimale à laquelle deux objets restent distinguables."
  ],
  [
    "Why can a signal be amplified inside a cell?",
    "One activated component can activate many molecules in the next step of a signalling cascade.",
    "Pourquoi un signal peut-il être amplifié dans une cellule ?",
    "Un composant activé peut en activer de nombreux autres à l'étape suivante de la cascade."
  ],
  [
    "Why does sequencing DNA not directly measure gene expression?",
    "DNA describes genetic information; RNA or protein measurements can reveal which genes are being expressed.",
    "Pourquoi séquencer l'ADN ne mesure-t-il pas directement l'expression génique ?",
    "L'ADN décrit l'information génétique ; la mesure des ARN ou des protéines peut révéler quels gènes sont exprimés."
  ],
  [
    "Can two cells with the same DNA express different genes?",
    "Yes. Their regulatory factors and chromatin states can differ, producing distinct expression patterns.",
    "Deux cellules possédant le même ADN peuvent-elles exprimer des gènes différents ?",
    "Oui. Leurs facteurs de régulation et états de chromatine peuvent différer, produisant des profils d'expression distincts."
  ],
  [
    "What is the role of the proton gradient?",
    "Protons returning through ATP synthase drive conformational changes that enable ATP formation.",
    "Quel est le rôle du gradient de protons ?",
    "Le retour des protons par l'ATP synthase entraîne les changements de conformation permettant la synthèse d'ATP."
  ],
  [
    "Why do long-chain fatty acids need the carnitine shuttle?",
    "The shuttle transfers long-chain acyl groups across the inner mitochondrial membrane for oxidation.",
    "Pourquoi les acides gras à longue chaîne nécessitent-ils la navette carnitine ?",
    "Elle transfère leurs groupements acyle à travers la membrane mitochondriale interne pour leur oxydation."
  ],
  [
    "Why do alveoli have thin walls?",
    "A short diffusion distance supports rapid gas exchange between the air and capillary blood.",
    "Pourquoi les alvéoles possèdent-elles une paroi mince ?",
    "Une courte distance de diffusion favorise les échanges gazeux entre l'air et le sang capillaire."
  ],
  [
    "What does thrombin do to fibrinogen?",
    "It cleaves fibrinogen to produce fibrin monomers, which assemble into a clot.",
    "Que fait la thrombine au fibrinogène ?",
    "Elle le clive en monomères de fibrine, qui s'assemblent pour former le caillot."
  ],
  [
    "How do fungal cell walls differ from bacterial cell walls?",
    "Many fungi use chitin and glucans in their walls; most bacteria use peptidoglycan.",
    "En quoi la paroi fongique diffère-t-elle de la paroi bactérienne ?",
    "Les champignons utilisent notamment des glucanes et de la chitine ; la plupart des bactéries utilisent du peptidoglycane."
  ],
  [
    "Why are parasites not a single evolutionary group?",
    "Parasitism is a way of obtaining resources from a host and has arisen in many unrelated lineages.",
    "Pourquoi les parasites ne forment-ils pas un groupe évolutif unique ?",
    "Le parasitisme est un mode de vie aux dépens d'un hôte, apparu dans de nombreuses lignées non apparentées."
  ],
  [
    "What distinguishes an ecosystem from a biome?",
    "An ecosystem includes interacting organisms and their environment; a biome groups similar large-scale ecological communities.",
    "Quelle différence entre un écosystème et un biome ?",
    "Un écosystème englobe les organismes en interaction et leur milieu ; un biome regroupe de grandes communautés écologiques similaires."
  ],
  [
    "What is the role of the pollen tube?",
    "It delivers male gametes to the female gametophyte within the ovule.",
    "Quel est le rôle du tube pollinique ?",
    "Il achemine les gamètes mâles vers le gamétophyte femelle à l'intérieur de l'ovule."
  ]
];
const EXTRA_READING = [
  "https://openstax.org/books/biology-2e/pages/4-1-studying-cells",
  "https://openstax.org/books/biology-2e/pages/9-1-signaling-molecules-and-cellular-receptors",
  "https://openstax.org/books/biology-2e/pages/17-1-biotechnology",
  "https://openstax.org/books/biology-2e/pages/16-1-regulation-of-gene-expression",
  "https://openstax.org/books/biology-2e/pages/7-4-oxidative-phosphorylation",
  "https://openstax.org/books/biology-2e/pages/7-chapter-summary",
  "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-1-organs-and-structures-of-the-respiratory-system",
  "https://openstax.org/books/anatomy-and-physiology-2e/pages/18-5-hemostasis",
  "https://openstax.org/books/microbiology/pages/5-summary",
  "https://openstax.org/books/microbiology/pages/5-1-unicellular-eukaryotic-parasites",
  "https://openstax.org/books/biology-2e/pages/44-chapter-summary",
  "https://openstax.org/books/biology-2e/pages/32-2-pollination-and-fertilization"
];
if(typeof module!=="undefined") module.exports={EXTRA_PROMPTS,EXTRA_INSIGHTS,EXTRA_READING};
