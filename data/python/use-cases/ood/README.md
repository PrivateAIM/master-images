# Python OOD Image

Prebuilt Python 3 image for `OOD`. PyTorch is installed as the CPU-only build.

The FLAME analysis for this image ranks the 3D images of each data node by how unusual they are and returns a short list of candidates for a visual review.
Its code is in [MIC-DKFZ/privateaim-analyses](https://github.com/MIC-DKFZ/privateaim-analyses/tree/main/ood), folder `ood/`.

# Out-of-Distribution (OOD) Anomaly Detection

This project uses **[PatchCore3D](https://github.com/DFrolova/PatchCore3D)** for anomaly detection tasks in 3D medical imaging.  
It uses the pre-trained **[SPECTRE](https://github.com/cclaess/SPECTRE)** model.

## Pre-trained Model

**SPECTRE** ViT-Large backbone, CT foundation model
([Hugging Face](https://huggingface.co/cclaess/SPECTRE), file `spectre_backbone_vit_large_patch16_128.pt`).
Code under the MIT License, weights under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
(non-commercial use only).

## Code Licenses

This project incorporates code from the following repository:

- **PatchCore3D** ([DFrolova/PatchCore3D](https://github.com/DFrolova/PatchCore3D))  
  *License:* MIT License (included in this repository as [`LICENSE`](./LICENSE))  

PatchCore3D internally incorporates or adapts code from the following repositories:

- **PatchCore Inspection** ([amazon-science/patchcore-inspection](https://github.com/amazon-science/patchcore-inspection))  
  *License:* Apache License 2.0

- **Constrained Anomaly Segmentation** ([jusiro/constrained_anomaly_segmentation](https://github.com/jusiro/constrained_anomaly_segmentation))  
  *License:* MIT License

- **yAwareContrastiveLearning** ([Duplums/yAwareContrastiveLearning](https://github.com/Duplums/yAwareContrastiveLearning))  
  *License:* CeCILL-B License

- **CGV MOOD 2022** ([2na-97/CGV_MOOD2022](https://github.com/2na-97/CGV_MOOD2022))  
  *License:* MIT License; only used internally via PatchCore3D 

- **IFL Unsupervised Anomaly Detection** ([snavalm/ifl_unsup_anom_det](https://github.com/snavalm/ifl_unsup_anom_det))  
  *License:* MIT License (modified for PatchCore3D)

- **mDDPM** ([hasan1292/mDDPM](https://github.com/hasan1292/mDDPM))  
  *License:* MIT License (modified for PatchCore3D)

- **AnoDDPM** ([Julian-Wyatt/AnoDDPM](https://github.com/Julian-Wyatt/AnoDDPM))  
  *License:* MIT License (modified for PatchCore3D)

> Note: In this project we **only use PatchCore3D directly**, and all other code is included via PatchCore3D. Some of these repos have been slightly modified within PatchCore3D to run properly.


Please ensure that any use of this project complies with the terms of the above licenses.

## Acknowledgements

- PatchCore3D authors: [DFrolova](https://github.com/DFrolova/PatchCore3D)  
- PatchCore Inspection authors: [Amazon Science](https://github.com/amazon-science/patchcore-inspection)

## Citing

This project builds upon **PatchCore3D** and **SPECTRE**. If you use ideas, code, or models from this project in your work, please cite both papers:

```
Frolova, D., Katrutsa, A., & Oseledets, I. (2023). *Feature-Based Pipeline for Improving Unsupervised Anomaly Segmentation on Medical Images*. In **International Workshop on Uncertainty for Safe Utilization of Machine Learning in Medical Imaging** (pp. 115–125). Springer.

Claessens, C., Viviers, C., D'Amicantonio, G., Bondarev, E., & van der Sommen, F. (2025). *Scaling Self-Supervised and Cross-Modal Pretraining for Volumetric CT Transformers*. arXiv:2511.17209.
```
