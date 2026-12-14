FROM python:3.12

ARG DEBIAN_FRONTEND=noninteractive

RUN apt-get update -yqq && \
    apt-get dist-upgrade -yqq && \
    apt-get install -yqq git \
    unzip \
    curl \
    libgl1 \
    libx11-6 \
    libxrender1 \
 && rm -rf /var/lib/apt/lists/*

RUN mkdir -p src/models/

RUN curl -fL --retry 3 "https://zenodo.org/record/5113483/files/public_bpr_model.zip?download=1" \
    -o tmp.zip && \
    unzip tmp.zip -d src/models && \
    rm tmp.zip

COPY requirements.txt /tmp/requirements.txt

RUN python3 -m pip install --upgrade pip

RUN pip3 install --no-cache-dir --no-deps torch==2.3.0 torchvision==0.18.0 --index-url https://download.pytorch.org/whl/cpu

RUN pip3 install --no-cache-dir -r /tmp/requirements.txt

# bpreg pins its dependencies exactly; requirements.txt installs all of them
RUN pip3 install --no-cache-dir --no-deps -e git+https://github.com/MIC-DKFZ/BodyPartRegression.git@7f66baab5aa53c07eb08d89b4b891293fcc04641#egg=bpreg

RUN pip3 install git+https://github.com/PrivateAIM/python-sdk-patterns.git@1.2.1

RUN python3 -c "import torch, mitk, SimpleITK, flame.star; \
    assert torch.version.cuda is None; \
    from bpreg.inference.inference_model import InferenceModel; \
    InferenceModel('/src/models/public_bpr_model/', gpu=False)"
