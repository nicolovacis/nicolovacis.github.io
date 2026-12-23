// Selected publications, newest first.
// stage: 'preparation' | 'review' | 'accepted'
// Unpublished work uses `summary` (the CV line only) instead of `abstract`.
const publications = [
  {
    year: '2026',
    image: 'assets/img/princeton.jpg',
    title: 'Closing the Sim-to-Real Gap with Physically-Based Camera Simulation',
    authors: '<b>Nicolò Vacis</b>, with Prof. Jia Deng · Princeton Vision &amp; Learning Lab',
    status: 'In preparation · target: ICCV 2027',
    stage: 'preparation',
    summary: 'Extending Infinigen with physically-based camera sensors to improve depth and segmentation robustness for robotics.'
  },
  {
    year: '2026',
    image: 'assets/img/aaai.jpg',
    title: 'Every Head Counts: Mask-Alignment Calibration for Semantic Recovery Under Domain Shift',
    authors: '<b>Nicolò Vacis</b>, Zhu Wang, Yuyao Yang, Giovanni Vaccarino, Sathya N. Ravi',
    status: 'Accepted at AAAI 2027',
    stage: 'accepted',
    abstract: 'Vision-language models (VLMs) encode semantic knowledge that transfers across domains, yet their raw attention provides unreliable spatial evidence due to sharp variation in grounding quality across heads. Existing training-free attention extractors typically average all heads uniformly or retain a top-k subset, which can respectively mix noisy signals or discard complementary cues. We introduce mask-alignment calibration, a training-free method that estimates a signed continuous weight for every layer-head pair in closed form based on its separation of labeled class regions from the background. The resulting class-agnostic weight matrix aggregates frozen VLM attention into class-conditioned softmaps, keeping weak but correctly grounded heads rather than discarding them. To evaluate these softmaps as a transferable spatial prior, we use them for VLM-guided semantic recovery under domain shift, with no target-domain recalibration. Specifically, we propose to use the calibrated anchors to identify likely class locations, and a frozen base segmenter’s features expand them into regions while the models remain unchanged. Across eleven datasets, our calibration achieves the best aggregate results across softmap metrics and leads to significant improvements in downstream segmentation tasks. Applied to frozen segmenters, it improves performance under adverse conditions across five diverse bases, and the same prior raises panoptic segmentation quality. These results show that mask-aligned head weighting provides reusable spatial evidence across domains, VLM backbones, segmenters, and multiple downstream applications.'
  },
  {
    year: '2026',
    image: 'assets/img/flame.jpg',
    title: 'FLAME: A Deployable Framework for Layer-wise Automatic Mixed-Precision Quantization on Embedded Devices',
    authors: 'Greta Corti, Matteo Vitali, <b>Nicolò Vacis</b>, Vittorio Palladino, Luca Merigo, Sara Pidò, Matteo Matteucci',
    status: 'Accepted at ACM Transactions on Mathematical Software (TOMS)',
    stage: 'accepted',
    abstract: 'Deploying deep neural networks on resource-constrained embedded devices requires models that are both accurate and efficient in memory footprint and compute cost. Uniform INT8 quantization is simple and widely supported by embedded inference toolchains, but it can degrade accuracy beyond acceptable limits for tasks sensitive to low-precision arithmetic. Mixed-precision quantization can recover accuracy by assigning different precisions to different layers, but it introduces a combinatorial search problem, and many existing methods require retraining or lack a complete path to deployment. We introduce FLAME, a training-free ONNX-based framework for automatic mixed-precision quantization targeting embedded deployment. Given a pretrained PyTorch model, FLAME converts it to ONNX, estimates layer-wise sensitivity via statistical distances between FP32 and INT8 activations, and applies a genetic algorithm guided by a sigmoid-gated fitness function over task performance, model size, and CPU-measured inference time. We validate FLAME on YOLOv8n-Pose, MobileNetV2, and DeepLabV3, and deploy selected configurations on STM32N6 and GAP9. Results show that FLAME recovers much of the accuracy lost under uniform INT8 quantization while preserving significant compression and exposing practical deployment trade-offs on real hardware.'
  },
  {
    year: '2025',
    image: 'assets/img/aida.jpg',
    title: 'Camera-Based 3D Object Detection as a LiDAR Backup for Autonomous Driving',
    authors: 'AIDA autonomous driving team, Politecnico di Milano · with FIAT, Maserati and Cisco',
    status: 'Project report · AIDA, Politecnico di Milano',
    stage: 'preparation',
    abstract: 'We evaluate whether camera-only 3D object detection can serve as a reliable backup or complement to LiDAR for autonomous vehicles. We study two state-of-the-art multi-camera models, SparseBEV and StreamPETR, running pretrained inference and fine-tuning them on nuScenes and on a custom dataset collected with the AIDA vehicle, including a pseudo-labeled training set and the manually labeled AIDA-MDP-500 test set. StreamPETR achieves higher overall mAP and NDS, and fine-tuning it on pseudo-labeled data significantly improves detection on AIDA-MDP-500, while SparseBEV degrades when fine-tuned on the limited custom data. Our results show that camera-only models are a useful complement to LiDAR, but a performance gap remains.'
  },
  {
    year: '2025',
    image: 'assets/img/probe.jpg',
    title: 'Experimenting Deep Learning Models for Optical Probe Glass and Mirror Measurements',
    authors: 'Alessandro Verosimile*, Andrea Fondacaro*, <b>Nicolò Vacis</b>, Marco D. Santambrogio, Francesco Lenzi, Alessandro Cominelli',
    status: 'In preparation · target: ACM Transactions on Architecture and Code Optimization (TACO)',
    stage: 'preparation',
    abstract: 'Optical probes estimate distance and angle from reflected light, but conventional edge-detection pipelines lose accuracy under large misalignments, optical halos and acquisition artifacts. We propose a hybrid computer vision and deep learning pipeline in which a CNN classifier routes each image either to the conventional algorithm or to a CNN regressor. The classifier and regressor share a convolutional feature extractor deployed on the FPGA programmable logic, while the dense layers run on the processing system. Using the Vitis AI toolchain, we study pruning, quantization and quantization-aware training on a resource-constrained embedded FPGA, include a FINN-based pilot study, and evaluate the pipeline on mirror and glass surfaces.'
  }
];

const PORTFOLIO_PAGES = 6;

function renderPublications() {
  document.getElementById('publications').innerHTML = publications.map(p => {
    const label = p.abstract ? 'Abstract' : 'Summary';
    return `
      <article class="pub">
        <div class="year">${p.year}</div>
        <div>
          <h3>${p.title}</h3>
          <p class="authors">${p.authors}</p>
          <p class="status ${p.stage}">${p.status}</p>
          <details><summary>${label}</summary><p>${p.abstract || p.summary}</p></details>
        </div>
        <img src="${p.image}" alt="" loading="lazy">
      </article>`;
  }).join('');
}

function renderPortfolio() {
  const pages = Array.from({ length: PORTFOLIO_PAGES }, (_, i) =>
    `<img src="assets/previews/portfolio-${i + 1}.jpg" alt="Portfolio, page ${i + 1}" loading="lazy">`);
  document.getElementById('portfolio-pages').innerHTML = pages.join('');
}

// Hash router: #home, #cv, #portfolio
const VIEWS = ['home', 'cv', 'portfolio'];

function showView() {
  const hash = location.hash.slice(1);
  const view = VIEWS.includes(hash) ? hash : 'home';
  VIEWS.forEach(id => { document.getElementById(id).hidden = id !== view; });
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.dataset.view === view));
  window.scrollTo(0, 0);
}

renderPublications();
renderPortfolio();
window.addEventListener('hashchange', showView);
showView();
