# Python BPR Image

Prebuilt Python 3 image for `BPR`. PyTorch is installed as the CPU-only build.

The FLAME analysis for this image predicts a score per slice for each CT volume of a data node and derives the examined body part.
Its code is in [MIC-DKFZ/BodyPartRegression](https://github.com/MIC-DKFZ/BodyPartRegression/tree/feature-flame/flame), branch `feature-flame`, folder `flame/`.

# Body Part Regression (BPR)

## License and Copyright
This project uses the Body Part Regression (BPR) model from the German Cancer Research Center (DKFZ), Division of Medical Image Computing (MIC).  
Original code copyright © Sarah Schuhegger / MIC-DKFZ, licensed under **Apache License 2.0**.  

This project includes modifications on top of the original [v1.0 release](https://github.com/MIC-DKFZ/BodyPartRegression).  
The original license is included as the file [`LICENSE`](./LICENSE).  
The public BPR model ([Zenodo 5113483](https://zenodo.org/records/5113483)) is downloaded at build time and is licensed
under CC BY-SA 4.0.  

**Note:** This project contains modifications; the original license still applies to the underlying BPR code. See `LICENSE` for full details.



