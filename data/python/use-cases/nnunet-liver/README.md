# Python nnU-Net Liver Image

Prebuilt Python 3 image for `nnU-Net-Liver`. PyTorch is installed with CUDA 11.8, so nnU-Net uses a GPU if the node
provides one.

The FLAME analysis for this image segments the liver and liver tumours in the CT images of each data node and returns the liver and tumour volumes and the number of tumour lesions per case.
Its code is in [MIC-DKFZ/privateaim-analyses](https://github.com/MIC-DKFZ/privateaim-analyses/tree/main/nnunet-liver), folder `nnunet-liver/`.

# nnU-Net Liver Segmentation

## License and Copyright
This project uses the nnU-Net (v1) framework from the German Cancer Research Center (DKFZ), Division of Medical Image Computing (MIC).  
Original code copyright © MIC-DKFZ, licensed under **Apache License 2.0**.  

This project includes modifications on top of the original [nnU-Net v1 release](https://github.com/MIC-DKFZ/nnUNet/tree/nnunetv1).  
The original license is included as the file [`LICENSE`](./LICENSE).  
The pretrained `Task029_LiTS` model is downloaded at build time and is licensed under
[CC BY-NC 4.0](https://zenodo.org/records/4003545) (non-commercial use only).  
The [MITK](https://www.mitk.org) file converter is downloaded at build time and is licensed under the BSD 3-Clause License.  

**Note:** This project contains modifications; the original license still applies to the underlying nnU-Net code. See `LICENSE` for full details.
