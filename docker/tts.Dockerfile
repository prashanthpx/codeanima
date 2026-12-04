# The narrator's voice: Kokoro (82M, Apache-2.0), offline text-to-speech on the CPU.
# `make voice` uses it to record the spoken stories as mp3 files in apps/web/public/voice/.
FROM python:3.12-slim
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg \
    && rm -rf /var/lib/apt/lists/*
RUN pip install --no-cache-dir kokoro-onnx==0.6.1 soundfile==0.13.1
ADD https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx /models/kokoro-v1.0.onnx
ADD https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin /models/voices-v1.0.bin
RUN chmod -R a+r /models
ENV HOME=/tmp
