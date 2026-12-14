FROM python:3.12

ENV DEBIAN_FRONTEND=noninteractive
ENV PYTHONPATH=/

RUN apt-get update -yqq && \
    apt-get install -yqq \
        git \
        libglib2.0-0 \
        libgl1 \
        libx11-6 \
        libxrender1 \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

RUN python3 -m pip install --upgrade pip

RUN git clone https://github.com/DFrolova/PatchCore3D.git PatchCore3D && \
    git -C PatchCore3D checkout 184a68b4935a3a5925005098317e82dce76c4c5e

RUN mkdir -p PatchCore3D/src/model && \
    curl -fL --retry 3 -o PatchCore3D/src/model/spectre_backbone_vit_large_patch16_128.pt \
    "https://huggingface.co/cclaess/SPECTRE/resolve/b166c0bd4867cdc1d31eda445f2d538572d3dfff/spectre_backbone_vit_large_patch16_128.pt" && \
    echo "765650eef32b9c5f97de4788671bdb65f712dd3747867b055a2bdfd7cf390004  PatchCore3D/src/model/spectre_backbone_vit_large_patch16_128.pt" | sha256sum -c - && \
    chmod a+r PatchCore3D/src/model/spectre_backbone_vit_large_patch16_128.pt

COPY dimensions.patch PatchCore3D/dimensions.patch

RUN git -C PatchCore3D apply dimensions.patch

RUN pip3 install --no-cache-dir --no-deps ./PatchCore3D

RUN pip3 install --no-cache-dir --no-deps torch==2.5.1 torchvision==0.20.1 --index-url https://download.pytorch.org/whl/cpu

COPY requirements.txt /tmp/requirements.txt

RUN pip3 install --no-cache-dir -r /tmp/requirements.txt

RUN pip3 install --no-cache-dir git+https://github.com/PrivateAIM/python-sdk-patterns.git@1.2.1

RUN python3 -c "import torch, torchvision, faiss, mitk, SimpleITK, sklearn, flame.star, PatchCore3D.src.patchcore3d.patchcore3d; \
    assert torch.version.cuda is None; \
    from spectre.models import vit_large_patch16_128; from spectre.presets import BACKBONE_KWARGS; \
    vit_large_patch16_128(checkpoint_path_or_url='/PatchCore3D/src/model/spectre_backbone_vit_large_patch16_128.pt', dynamic_img_size=True, **BACKBONE_KWARGS)"
