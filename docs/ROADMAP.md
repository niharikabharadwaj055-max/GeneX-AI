# GeneX AI — Implementation Roadmap

## Phase 1: Core Bioinformatics & API Foundation (Completed in Prototype)
- [x] IUPAC FASTA parser, validator, and reverse-complement engine
- [x] Nucleotide composition, GC/AT skew, sliding-window GC% profile, $T_m$, and CpG island metrics
- [x] Six-frame ORF detection (`+1..+3`, `-1..-3`) with Kozak initiation & GC3 scoring
- [x] Zero-dependency REST API (`backend/server.py`) and automated unit tests (`backend/tests/test_pipeline.py`)

## Phase 2: Mutation Explorer & Explainable AI (Completed in Prototype)
- [x] Needleman-Wunsch global sequence alignment with SNP, insertion, and deletion calling
- [x] Codon & amino-acid consequence classifier (Synonymous, Missense, Nonsense, Frameshift)
- [x] Additive XAI feature attribution engine with reasoning steps and confidence calibration

## Phase 3: Interactive 3D Digital Twin, Evidence & Assistant (Completed in Prototype)
- [x] WebGL Three.js 3D B-DNA double helix with OrbitControls, ORF region halos, mutation beacons, and click inspection
- [x] Live NCBI E-utilities, Ensembl REST, and UniProtKB connectors with offline verified ClinVar fallback
- [x] Sequence-grounded AI Research Assistant (Gemini API + deterministic offline bio-reasoner)
- [x] Curated hackathon demo FASTAs (`TP53`, `HBB`, `BRCA1`, `SARS-CoV-2`)

## Phase 4: Sequence Toolkit Extension (Added)
- [x] Reverse-complement sequence utility
- [x] Six-frame translation preview
- [x] Restriction enzyme recognition-site map (common enzymes)
- [x] Custom IUPAC motif scanning with 1-based positions

## Phase 5: Post-Hackathon Production Scale-Up (Next Milestones)
- [ ] **Genomic Scale & BAM/VCF Support:** Integrate `pysam` / `biopython` and minimap2/BWA-MEM alignment for chromosome-scale FASTQ/VCF ingestion.
- [ ] **AlphaMissense & ESM-2 Protein Embeddings:** Run transformer-based variant pathogenicity scoring alongside additive SHAP explanations.
- [ ] **3D Protein Structure Linking:** Pair DNA mutations directly with AlphaFold / RCSB PDB 3D protein ribbons using Mol* or NGL Viewer.
- [ ] **Multi-Sample Cohort Comparison:** Batch FASTA/VCF upload with phylogenetic clustering and cohort variant frequency heatmaps.
- [ ] **Auth, Audit Logs & Cloud Deployment:** Containerize with Docker, add Postgres/Redis caching for NCBI/Ensembl queries, and enforce HIPAA/GDPR-ready workspace isolation.
