const QUESTIONS = [
  {
    "domain": "reading_mri_space",
    "chapter": 1,
    "question": "An axial series acquired parallel to the AC-PC line is compared with an older axial series acquired parallel to the orbitomeatal line. What is the best way to compare a lesion between the two?",
    "options": {
      "A": "Match the lesion to nearby landmarks, since slice angles and numbers differ between acquisitions",
      "B": "Match the slice numbers directly, because the series names are the same and the planes agree",
      "C": "Compare only the lesion diameters, because those do not depend on any reference landmarks nearby",
      "D": "Rely on the scanner's table position, because it reflects the lesion's depth exactly between studies"
    },
    "answer": "A",
    "explanation": "Slice numbers refer to positions in each separate acquisition and shift when the angle, field of view or head position differs. Diameter alone leaves out location and cannot show whether the same structure is being followed. Table position is a record of where the couch stopped, not a measure of where a lesion lies inside the head, and it changes with each setup.",
    "id": 1
  },
  {
    "domain": "reading_mri_space",
    "chapter": 1,
    "question": "A coronal image shows a thick left temporal lobe and a thin right one, with the interhemispheric fissure running obliquely across the image. What is the most appropriate next step?",
    "options": {
      "A": "Report left temporal enlargement, since the left lobe appears larger on this single image",
      "B": "Recommend contrast imaging at once, since a mass explains the one-sided fullness best",
      "C": "Measure the lobes on this slice, then use that difference to estimate the volume asymmetry",
      "D": "Check for head rotation and confirm bilateral landmarks in other planes first"
    },
    "answer": "D",
    "explanation": "A tilted fissure shows that the slice cuts the two lobes at different levels, which can mimic enlargement of one side. Calling a mass or enlargement from one rotated slice risks a false finding and an unneeded study. Measuring on a single oblique slice only quantifies the rotation, not the anatomy, so the number would be misleading.",
    "id": 2
  },
  {
    "domain": "reading_mri_space",
    "chapter": 1,
    "question": "A research paper reports a peak in a language task at a given coordinate in Talairach space, and a clinician wants to compare it with her own MNI-based data. What is the most defensible approach?",
    "options": {
      "A": "Treat the coordinates as identical because both systems place their origin at the anterior commissure",
      "B": "Discard the paper, because coordinates from different systems can never be related to each other at all",
      "C": "Convert between the two spaces, state the method used, and interpret the result as approximate",
      "D": "Add a fixed offset to every value, because the two spaces differ by one constant shift"
    },
    "answer": "C",
    "explanation": "The two systems have close origins but differ in overall size and in the position of several structures, so identical values do not mean the same place. A single fixed shift does not describe a difference that varies across the brain. Rejecting every cross-space comparison is also too strict, since approximate conversion is accepted when the limits are stated.",
    "id": 3
  },
  {
    "domain": "reading_mri_space",
    "chapter": 1,
    "question": "A midsagittal T1-weighted image shows a small oval cross section of white matter just in front of the columns of the fornix, below the rostrum of the corpus callosum. This structure is most likely the:",
    "options": {
      "A": "posterior commissure, which marks the upper end of the cerebral aqueduct near the pineal",
      "B": "anterior commissure, a common reference point for stereotactic and atlas coordinates",
      "C": "habenular commissure, which lies at the base of the stalk of the pineal gland",
      "D": "massa intermedia, which crosses the third ventricle between the two thalami near the center"
    },
    "answer": "B",
    "explanation": "The posterior commissure lies behind, at the junction of the aqueduct and the third ventricle, near the pineal region. The habenular commissure is also posterior, in the pineal stalk area. The massa intermedia crosses the third ventricle between the thalami and is not located at the lamina terminalis in front of the fornix.",
    "id": 4
  },
  {
    "domain": "reading_mri_space",
    "chapter": 1,
    "question": "A neurosurgical planning system displays images in neurological convention, while the radiologist who read the scan used radiological convention. The report says a lesion lies on the left. What should the surgical team do?",
    "options": {
      "A": "Confirm laterality against the chart, consent and a verified marker before accepting any plan",
      "B": "Operate on the side where the lesion appears on the viewer's left on the workstation",
      "C": "Assume the radiologist erred, because the workstation convention overrides the written report in every case",
      "D": "Flip the images so they match the radiologist's convention, then proceed without further review"
    },
    "answer": "A",
    "explanation": "Choosing a side by where the lesion appears on the screen is exactly the error the two conventions can cause. Assuming that one reader is wrong without evidence is not a safe check, and flipping the data without a second source of truth only hides the discrepancy. Laterality must be tied to the chart, the consent and a verified marker.",
    "id": 5
  },
  {
    "domain": "reading_mri_space",
    "chapter": 1,
    "question": "The AC-PC line is used in stereotactic anatomy mainly because it:",
    "options": {
      "A": "marks the exact boundary between the diencephalon and the midbrain in every patient",
      "B": "defines the plane that separates the frontal lobe from the temporal lobe in all adults",
      "C": "measures the size of the third ventricle and so reflects total brain volume directly",
      "D": "gives a reproducible axis for straightening images and planning deep targets"
    },
    "answer": "D",
    "explanation": "The line is a geometric axis between two commissures, not a boundary between brain divisions, and it does not separate lobes. It does not measure ventricular size or brain volume. Its value is that two small, visible landmarks give a repeatable orientation and a reference for planning, which the clinical and research literature has used for decades.",
    "id": 6
  },
  {
    "domain": "reading_mri_space",
    "chapter": 1,
    "question": "A lesion mask was drawn on an image normalized to a template in a patient with a large resection cavity. The mask lies in a different gyrus than on the native scan. The best interpretation is that:",
    "options": {
      "A": "the native scan is wrong, because the template is based on many brains and is more accurate",
      "B": "the mask is correct, because normalization always aligns the cortex precisely in every patient",
      "C": "normalization was distorted by the cavity, so clinical decisions should use the native scan",
      "D": "the gyri changed position after surgery, so the discrepancy has no practical importance for planning"
    },
    "answer": "C",
    "explanation": "A template is an average and does not outrank the individual's own scan for an individual's anatomy. Normalization is least reliable when a cavity or lesion deforms the brain, so alignment is not guaranteed. The discrepancy matters because a decision based on the wrong gyrus can place a surgical or radiotherapy margin in the wrong place.",
    "id": 7
  },
  {
    "domain": "reading_mri_space",
    "chapter": 1,
    "question": "Which pair of statements correctly separates an observation from an anatomic inference?",
    "options": {
      "A": "A hyperintense focus lies in the hand knob; the focus shows signal change on this sequence",
      "B": "A rounded hyperintense focus lies in cortex; it is probably the precentral gyrus",
      "C": "The patient has a motor seizure; the lesion causes the seizure through the precentral gyrus",
      "D": "The gyrus is the primary motor cortex; the hyperintense signal reflects neuronal loss in the area"
    },
    "answer": "B",
    "explanation": "Naming the hand knob as if it were seen puts an inference ahead of the observation and reverses the order of certainty. Describing a seizure and a causal route through a gyrus blends clinical history and mechanism into the image description. Stating neuronal loss as a visible fact is wrong because imaging does not show neuronal loss directly.",
    "id": 8
  },
  {
    "domain": "reading_mri_space",
    "chapter": 1,
    "question": "On axial slices at the level of the basal ganglia, a reader sees the genu of the internal capsule pointing medially between the lentiform nucleus and the thalamus. This helps because it:",
    "options": {
      "A": "gives a stable deep landmark that is not easily lost in older or atrophic brains",
      "B": "identifies the motor cortex directly, because capsule fibers end at the precentral gyrus",
      "C": "proves that the slice is parallel to the AC-PC line in every case",
      "D": "replaces the need for a sagittal view, since the capsule shows all lobes clearly"
    },
    "answer": "A",
    "explanation": "The capsule is a white matter structure and does not end at the cortex in the way described; fibers pass through it to many cortical areas. Its shape can be seen on slices that are not parallel to the AC-PC line, so it cannot prove slice angle. It also cannot show the whole brain and does not replace views in other planes.",
    "id": 9
  },
  {
    "domain": "reading_mri_space",
    "chapter": 1,
    "question": "An automated tool labels a lesion adjacent to a resection cavity as the left supramarginal gyrus, and the label will guide a language plan. What should the reader do first?",
    "options": {
      "A": "Accept the label, because automated labels are faster and more consistent than manual review",
      "B": "Delete the label, because automated tools cannot be used in any patient with prior surgery",
      "C": "Use the label only for the research dataset, then rely on a clinical judgment later",
      "D": "Review the label against native anatomy, since the cavity may distort alignment"
    },
    "answer": "D",
    "explanation": "Speed and consistency do not make a label correct in an atypical brain, and a language plan depends on accuracy. Discarding all tools is excessive since they remain useful when checked. Reserving the label for research does not address the clinical decision, which still needs a verified anatomic location.",
    "id": 10
  },
  {
    "domain": "reading_mri_space",
    "chapter": 2,
    "question": "A thin-slice T1 image shows the globus pallidus nearly isointense to the putamen, while T2 shows it clearly darker. What best explains this difference?",
    "options": {
      "A": "The T1 sequence was acquired with an error because the nuclei should differ on every sequence",
      "B": "Iron shortens T2 and has little effect on T1, so contrast differs between sequences",
      "C": "Gadolinium has accumulated in the putamen, which makes it brighter on the T2 image",
      "D": "The pallidus contains more free water, which is dark on T2 and bright on T1"
    },
    "answer": "B",
    "explanation": "Different contrast between sequences is expected and does not indicate a technical error. Gadolinium shortens T1 and was not described, and it does not explain a T2 difference. Free water is bright on T2 and dark on T1, so the stated direction is reversed, and the pallidus is darker because of iron, not water.",
    "id": 11
  },
  {
    "domain": "reading_mri_space",
    "chapter": 2,
    "question": "A lesion lies directly beside the lateral ventricle and is obscured by bright fluid on a T2-weighted image. Which sequence is the best next step?",
    "options": {
      "A": "FLAIR, which suppresses fluid signal and leaves the nearby abnormality easier to see",
      "B": "T1 before contrast, which makes the fluid bright and the lesion dark by comparison",
      "C": "Diffusion trace image alone, which suppresses the ventricular signal across the brain",
      "D": "Susceptibility imaging, which shows fluid as the brightest structure in the whole head"
    },
    "answer": "A",
    "explanation": "Fluid is dark, not bright, on unenhanced T1, so the described effect is wrong. The diffusion trace image does not generally suppress ventricular signal, and it addresses a different question. Susceptibility images emphasize veins, iron and blood products and do not show fluid as the brightest structure.",
    "id": 12
  },
  {
    "domain": "reading_mri_space",
    "chapter": 2,
    "question": "A region is bright on a diffusion-weighted image and bright on the apparent diffusion coefficient map. What is the most likely explanation?",
    "options": {
      "A": "True restricted diffusion, as in an acute infarct, because both images are bright",
      "B": "Motion artifact, because diffusion images cannot show the same finding on both maps",
      "C": "A flow void, because rapidly moving blood always gives high signal on both maps",
      "D": "T2 shine-through, since a long T2 can brighten the image without restriction"
    },
    "answer": "D",
    "explanation": "Restricted diffusion is bright on the diffusion image but dark on the coefficient map, so brightness on both argues against it. A flow void is a signal loss, not high signal. Motion can degrade an image but does not by itself explain a coherent lesion that looks the same on both maps.",
    "id": 13
  },
  {
    "domain": "reading_mri_space",
    "chapter": 2,
    "question": "A reader notes a thin, symmetric area of enhancement at the infundibulum, choroid plexus and pineal region after gadolinium. How should this be interpreted?",
    "options": {
      "A": "Probable metastases, because enhancement in several midline structures implies disseminated tumor",
      "B": "Breakdown of the barrier in each structure, which always indicates inflammatory disease",
      "C": "Expected enhancement in structures lacking a blood-brain barrier, absent other findings",
      "D": "Gadolinium retention from earlier scans, which makes these structures bright without current uptake"
    },
    "answer": "C",
    "explanation": "These structures enhance in healthy people because they have no barrier or have fenestrated capillaries, so symmetric thin enhancement does not suggest metastasis. Calling it breakdown of an existing barrier misreads normal anatomy. Retention from earlier scans is a separate topic and does not explain normal contrast-enhanced appearance.",
    "id": 14
  },
  {
    "domain": "reading_mri_space",
    "chapter": 2,
    "question": "Susceptibility-weighted imaging in a healthy adult shows fine dark lines running perpendicular to the lateral ventricles in the white matter. These most likely represent:",
    "options": {
      "A": "calcified perivascular deposits that are normal in the frontal and occipital lobes",
      "B": "medullary veins, which are dark because of deoxygenated blood",
      "C": "ependymal folds, which appear dark because they contain a large amount of iron",
      "D": "myelin bundles, which become dark whenever they are cut in cross section"
    },
    "answer": "B",
    "explanation": "Calcified deposits would not be expected as a regular linear pattern in healthy white matter. Ependymal folds are not a source of iron-related contrast. Myelin bundles are not dark on susceptibility images in this way; the lines follow the orientation of the draining deep medullary veins toward the ventricular surface.",
    "id": 15
  },
  {
    "domain": "reading_mri_space",
    "chapter": 2,
    "question": "Which statement about MP-RAGE is most accurate?",
    "options": {
      "A": "A 3D T1-weighted scan, usually isotropic, suited to cortical measurement and reslicing",
      "B": "It is a diffusion sequence that estimates fiber orientation from gradients in many directions",
      "C": "It is a susceptibility sequence that emphasizes veins and iron by using phase information",
      "D": "A T2-weighted two-dimensional sequence designed to display fluid and flow voids in cisterns"
    },
    "answer": "A",
    "explanation": "Diffusion tensor imaging, not MP-RAGE, estimates fiber orientation. Susceptibility-weighted imaging, not MP-RAGE, uses phase to emphasize veins and iron. MP-RAGE is a T1 sequence with an inversion preparation and a three-dimensional readout, and it is not a T2 sequence for fluid.",
    "id": 16
  },
  {
    "domain": "reading_mri_space",
    "chapter": 2,
    "question": "A fluid-attenuated sequence shows bright signal in the sulci over one hemisphere in a patient who received high-flow oxygen. What is the best interpretation?",
    "options": {
      "A": "Definite subarachnoid hemorrhage, because any bright sulcus on this sequence is blood",
      "B": "Definite meningitis, because bright sulci appear only in infection of the subarachnoid space",
      "C": "Normal anatomy, because sulci are always bright on this sequence in healthy people",
      "D": "A nonspecific finding with several causes, including oxygen, needing clinical context"
    },
    "answer": "D",
    "explanation": "Bright sulci can be caused by blood, but also by protein, infection, tumor cells, oxygen, some anesthetics and artifact, so no single cause can be assumed. Sulci are normally dark on this sequence because fluid is suppressed. Infection is one possible cause among several and is not the only one.",
    "id": 17
  },
  {
    "domain": "reading_mri_space",
    "chapter": 2,
    "question": "A trainee describes a structure on a T1 image before contrast as enhancing, because it appears bright on the post-contrast series. What is the main error?",
    "options": {
      "A": "Enhancement is only visible on T2 images and cannot be assessed on T1 images",
      "B": "Gadolinium raises signal on T2 images, so a T1 comparison is not valid",
      "C": "The pre-contrast image was not compared; the structure may already be bright",
      "D": "The structure must be a vessel, because only vessels enhance on post-contrast images"
    },
    "answer": "C",
    "explanation": "Contrast agents are assessed mainly on T1 images, since they shorten T1. Enhancement is defined by comparison with the matching unenhanced series, since fat, methemoglobin or the posterior pituitary can be bright beforehand. Many non-vascular structures enhance when they lack a barrier, so enhancement is not restricted to vessels.",
    "id": 18
  },
  {
    "domain": "reading_mri_space",
    "chapter": 2,
    "question": "At 3 tesla, a deep brain stimulation team wants to separate the subthalamic nucleus from its neighbors. Which approach is most defensible?",
    "options": {
      "A": "Use a routine 5-millimeter T1 series, because nuclear borders are clear on any T1 image",
      "B": "Use high-resolution T2 or susceptibility images, noting that borders come from iron contrast",
      "C": "Use a diffusion trace image, because it shows the iron content of each nucleus directly",
      "D": "Use enhancement with gadolinium, because the nucleus lacks a blood-brain barrier and enhances"
    },
    "answer": "B",
    "explanation": "Routine thick T1 images give little contrast within the deep nuclei. The diffusion trace image does not measure iron. The subthalamic nucleus has an intact barrier and does not enhance in the normal brain, so gadolinium would not outline it.",
    "id": 19
  },
  {
    "domain": "reading_mri_space",
    "chapter": 2,
    "question": "A network synthesizes a FLAIR image from T1 and T2 inputs, and the synthetic image shows no lesion while the acquired FLAIR image shows a small one. What should the reader do?",
    "options": {
      "A": "Rely on the acquired sequence, because synthesis can omit or invent findings",
      "B": "Rely on the synthetic image, because it removes noise and is therefore more accurate",
      "C": "Average the two images, because their combination is more accurate than either alone",
      "D": "Discard both images, because disagreement between sequences means the scan failed"
    },
    "answer": "A",
    "explanation": "A synthetic image is a prediction based on typical patterns and can erase a real lesion. Removing noise is not the same as preserving pathology. Averaging mixes a measurement with a prediction and has no clear meaning. Disagreement is a reason to review the acquired data, not to discard everything.",
    "id": 20
  },
  {
    "domain": "reading_mri_space",
    "chapter": 3,
    "question": "An echo-planar diffusion image shows stretched orbitofrontal cortex with a bright crescent at the anterior inferior edge, while the T1 image is normal. What is the best explanation?",
    "options": {
      "A": "A frontal lobe mass, because bright crescents at the brain edge indicate tumor growth",
      "B": "Cortical dysplasia, because stretched gyri on diffusion images imply a developmental malformation, not artifact",
      "C": "Susceptibility distortion along the phase-encoding direction, greatest beside the sinuses",
      "D": "A true anatomic variant of the frontal lobe that appears only when diffusion gradients are applied"
    },
    "answer": "C",
    "explanation": "A mass would be seen on the structural image and would not stretch the cortex in a pattern tied to the phase-encoding axis. Dysplasia is a structural finding and would also appear on the T1 scan. Anatomy does not change with the gradients that are applied, so a diffusion-only finding points to the acquisition.",
    "id": 21
  },
  {
    "domain": "reading_mri_space",
    "chapter": 3,
    "question": "A 5-millimeter-thick T2 image shows a faint 3-millimeter focus that disappears on the adjacent slices. What is the most useful next step?",
    "options": {
      "A": "Report a definite lesion, because any focus seen on a single slice is real",
      "B": "Review a thin-slice acquisition, because partial volume may dilute or create the finding",
      "C": "Dismiss the finding, because anything smaller than five millimeters is always insignificant",
      "D": "Increase the displayed image size, because a larger display reveals true lesion boundaries"
    },
    "answer": "B",
    "explanation": "A finding on one thick slice may arise from averaging and cannot be called definite without confirmation. Small lesions can matter, so size alone does not justify dismissal. Enlarging the display only magnifies the same pixels and adds no resolution or information.",
    "id": 22
  },
  {
    "domain": "reading_mri_space",
    "chapter": 3,
    "question": "Which statement best describes why higher field strength is not always better for anatomy near the skull base?",
    "options": {
      "A": "Susceptibility distortion and signal loss near air and bone grow with field",
      "B": "Higher field reduces signal, so small voxels become impossible to image at all",
      "C": "The T1 of tissue shortens at higher field, which erases gray-white contrast entirely",
      "D": "Higher field changes the position of the skull base, which shifts every landmark"
    },
    "answer": "A",
    "explanation": "Signal rises with field strength, so the problem is not lost signal. The T1 of tissue lengthens with higher field and that alters contrast without erasing it. The scanner does not move anatomy; the artifact displaces the image of it, particularly beside air-filled spaces.",
    "id": 23
  },
  {
    "domain": "reading_mri_space",
    "chapter": 3,
    "question": "A tractogram overlaid on a structural scan appears shifted several millimeters forward at the temporal pole. Which question matters most before using it for surgical planning?",
    "options": {
      "A": "Was the tractogram colored by direction, since color affects position on the overlay?",
      "B": "Was the patient asked to hold still, since holding still removes all geometric distortion?",
      "C": "Was the structural scan acquired with a thick slice, since this alone moves the tracts?",
      "D": "Was echo-planar distortion corrected using a reverse phase-encoding scan or a field map?"
    },
    "answer": "D",
    "explanation": "Color is a display choice and does not move streamlines. Stillness reduces motion artifact but does not remove susceptibility distortion, which arises from the field itself. A thick structural slice limits resolution but does not produce a forward shift of an echo-planar acquisition near air.",
    "id": 24
  },
  {
    "domain": "reading_mri_space",
    "chapter": 3,
    "question": "A volumetric T1 scan from a restless child shows blurred gray-white contrast. How would this most likely affect an automated cortical thickness measurement?",
    "options": {
      "A": "Thickness would be overestimated, because blur always makes the cortex thicker",
      "B": "Thickness would be unaffected, because automated tools correct for all motion effects",
      "C": "Thickness would be underestimated, as motion lowers contrast and biases the surface",
      "D": "Thickness would be unmeasurable, because any blur makes all cortical analysis impossible"
    },
    "answer": "C",
    "explanation": "Studies of motion in structural scans report lower estimated thickness and volume, so the bias is typically downward. Automated methods cannot fully correct a degraded image. Measurement is often still possible, but with bias, so the better response is caution and repeat imaging where possible.",
    "id": 25
  },
  {
    "domain": "reading_mri_space",
    "chapter": 3,
    "question": "A dark linear streak in the third ventricle on a T2-weighted sagittal image is absent on 3D T2 and FLAIR. The most likely explanation is:",
    "options": {
      "A": "a colloid cyst, because dark signal in the third ventricle implies a mass",
      "B": "a flow void from pulsatile cerebrospinal fluid, a normal appearance",
      "C": "a calcified lesion, because calcium is always dark on T2-weighted images",
      "D": "a hemorrhage, because blood products darken fluid on every sequence at once"
    },
    "answer": "B",
    "explanation": "A cyst would persist across sequences and have a defined shape. Calcification would also persist on other sequences, so a finding that disappears is not calcium. Hemorrhage would produce signal change on several sequences and would not vanish when the acquisition changes.",
    "id": 26
  },
  {
    "domain": "reading_mri_space",
    "chapter": 3,
    "question": "Why can a sulcus narrower than one voxel appear closed on an image?",
    "options": {
      "A": "The voxel averages the two cortical walls with the thin film of fluid between",
      "B": "The cerebrospinal fluid in narrow sulci is always replaced by tissue during scanning",
      "C": "The scanner cannot detect fluid in any space smaller than five millimeters across",
      "D": "Narrow sulci disappear whenever the patient inhales, so they are absent in the image"
    },
    "answer": "A",
    "explanation": "Fluid is not replaced by tissue; it is averaged with the walls inside the voxel. Fluid can be detected in small spaces, but not resolved as a separate gap when smaller than the voxel. Breathing does not close sulci, and the effect is geometric and depends on resolution.",
    "id": 27
  },
  {
    "domain": "reading_mri_space",
    "chapter": 3,
    "question": "A phase-encoding direction is switched from anteroposterior to left-right, and a faint repeated image of the scalp moves from crossing the brain to crossing the cerebellum from side to side. What does this show?",
    "options": {
      "A": "The scalp copy is real anatomy, because anatomy moves when the direction is changed",
      "B": "The artifact is wrap-around, because wrap-around always produces ghosts of the scalp and face",
      "C": "The change proves that the patient moved to the left during the scan acquisition",
      "D": "The repeat is a ghost following the phase-encoding direction, which marks it as artifact"
    },
    "answer": "D",
    "explanation": "Real anatomy does not relocate when an acquisition setting is altered. Patient movement alone does not explain why the ghost shifts when only the encoding direction is changed. Wrap-around folds tissue from outside the field of view and has a different origin from a ghost caused by motion or pulsation.",
    "id": 28
  },
  {
    "domain": "reading_mri_space",
    "chapter": 3,
    "question": "At 7 tesla, signal dropout in the temporal lobes and cerebellum with central brightening elsewhere most likely reflects:",
    "options": {
      "A": "loss of brain tissue in those regions, which is common in healthy adults",
      "B": "a failure of the gradient coils, which affects only those two regions",
      "C": "radiofrequency field inhomogeneity caused by the shorter wavelength in tissue",
      "D": "the effect of age on iron accumulation, which is stronger in the temporal lobes"
    },
    "answer": "C",
    "explanation": "Dropout is an imaging effect and not tissue loss in healthy adults. Gradient failure would produce distortion of position, not a pattern of regional dropout with central brightening. Iron accumulation darkens deep nuclei on certain sequences, but it does not produce this pattern across the temporal lobes and cerebellum.",
    "id": 29
  },
  {
    "domain": "reading_mri_space",
    "chapter": 3,
    "question": "A deep-learning tool sharpens a thin-cortex region and makes the cortex look thicker and clearer. How should a reader use the result?",
    "options": {
      "A": "Use the sharpened image for measurement, because sharper images are always more accurate than raw ones",
      "B": "Compare with the acquired data and name the version measured, as detail may be invented",
      "C": "Average the sharpened and original images, so the errors of each cancel in the result",
      "D": "Reject the tool for any clinical use, because all learned reconstruction is invalid"
    },
    "answer": "B",
    "explanation": "A sharper image can look more convincing while containing detail the network supplied from learned patterns, so it is not necessarily more accurate. Blanket rejection discards a useful tool. Averaging does not cancel errors, since the sharpened image carries a systematic bias that the original does not share.",
    "id": 30
  },
  {
    "domain": "reading_mri_space",
    "chapter": 4,
    "question": "A term newborn's brain MRI shows bright posterior limbs of the internal capsule and dark white matter elsewhere on T1. How should this be read?",
    "options": {
      "A": "Diffuse hypomyelination, because most white matter should already be bright at term",
      "B": "Periventricular leukomalacia, because bright capsule fibers indicate hemorrhage along ventricular borders",
      "C": "A deficiency of myelin, because the capsule should appear dark before one year of age",
      "D": "Expected maturation, because the posterior limb myelinates early and the rest follows later"
    },
    "answer": "D",
    "explanation": "At term, only the earliest myelinated pathways are bright on T1 and most white matter is still dark, so a widely bright appearance would be abnormal. Hemorrhage is not suggested by a symmetric bright capsule. The posterior limb is one of the earliest structures to myelinate, so its brightness is normal and not a deficiency.",
    "id": 31
  },
  {
    "domain": "reading_mri_space",
    "chapter": 4,
    "question": "A thin fluid-intensity space lies between the frontal horns, between two septal leaflets, in a thirty-year-old with headache. The best description is:",
    "options": {
      "A": "a colloid cyst, which fills the third ventricle and blocks the foramen of Monro",
      "B": "a ventricular diverticulum, which suggests a prior shunt and a surgical history",
      "C": "a cavum septi pellucidi, a common persistent variant with no clinical meaning alone",
      "D": "an arachnoid cyst of the interhemispheric fissure, which should be drained surgically"
    },
    "answer": "C",
    "explanation": "A colloid cyst sits at the foramen of Monro and is usually a solid-looking round mass, not a thin space between leaflets. Nothing suggests a shunt. An interhemispheric arachnoid cyst lies outside the ventricles and, when incidental, does not require drainage.",
    "id": 32
  },
  {
    "domain": "reading_mri_space",
    "chapter": 4,
    "question": "Multiple small round spaces follow the lenticulostriate arteries in the lower basal ganglia and have fluid signal on all sequences without a surrounding bright rim. They most likely represent:",
    "options": {
      "A": "lacunar infarcts, which have gliotic walls and bright rims on FLAIR",
      "B": "enlarged perivascular spaces, which are a normal variant that increases with age",
      "C": "cysticercosis, which requires a scolex and surrounding enhancement to be diagnosed",
      "D": "metastases, which are solid and enhance after contrast administration"
    },
    "answer": "B",
    "explanation": "Lacunes typically show gliosis and a bright rim on FLAIR. Cysticercosis cysts have a scolex, wall enhancement or a surrounding reaction. Metastases are solid, enhance and usually cause edema, which these spaces do not.",
    "id": 33
  },
  {
    "domain": "reading_mri_space",
    "chapter": 4,
    "question": "A round filling defect in a transverse sinus has cerebrospinal fluid signal on all sequences, with flow signal around it. The most likely diagnosis is:",
    "options": {
      "A": "an arachnoid granulation, a normal projection of the arachnoid into the sinus",
      "B": "a venous thrombus, because filling defects in a sinus are always clots",
      "C": "a dural arteriovenous fistula, because flow signal around a defect implies a fistula",
      "D": "a sinus tumor, because any rounded defect in a sinus is neoplastic"
    },
    "answer": "A",
    "explanation": "A thrombus has the signal of blood products and often disrupts flow, which differs from fluid signal on all sequences. A fistula is a vascular shunt with early venous filling and abnormal vessels, not a fluid-signal defect. Tumors enhance and have solid signal and are not the leading explanation for a smooth fluid-signal defect.",
    "id": 34
  },
  {
    "domain": "reading_mri_space",
    "chapter": 4,
    "question": "A reader wants a midline venous reference on a sagittal image. Which sequence of structures drains the deep veins toward the torcula?",
    "options": {
      "A": "Internal cerebral vein, straight sinus, then vein of Galen, with the torcula receiving the final segment",
      "B": "Superior sagittal sinus, vein of Galen, then thalamostriate vein into the sigmoid sinus",
      "C": "Vein of Labbé, vein of Trolard, then the straight sinus into the cavernous sinus",
      "D": "Thalamostriate vein, internal cerebral vein, vein of Galen, straight sinus, then torcula"
    },
    "answer": "D",
    "explanation": "The superior sagittal sinus is not part of the deep route and the vein of Galen does not drain into the sigmoid sinus via the thalamostriate vein. The veins of Labbé and Trolard are superficial veins and do not feed the straight sinus. Placing the straight sinus before the vein of Galen reverses the direction of flow, since the vein of Galen empties into the straight sinus. The correct order is deep tributary, internal cerebral vein, vein of Galen, straight sinus and torcula.",
    "id": 35
  },
  {
    "domain": "reading_mri_space",
    "chapter": 4,
    "question": "Which statement about normal asymmetry is most accurate?",
    "options": {
      "A": "The right and left transverse sinuses are equal in more than nine of ten people",
      "B": "Any ventricular asymmetry indicates early hydrocephalus and requires prompt investigation",
      "C": "A longer left lateral fissure and a larger left planum are common average findings",
      "D": "Brain asymmetries are fixed and identical in every person across all populations"
    },
    "answer": "C",
    "explanation": "Mild ventricular asymmetry is common and does not indicate hydrocephalus without other signs. The transverse sinuses are frequently unequal, so the claim of equality is wrong. Asymmetries are statistical averages with considerable individual variation and are not identical in everyone.",
    "id": 36
  },
  {
    "domain": "reading_mri_space",
    "chapter": 4,
    "question": "An MRI after the age of seventy shows a darker globus pallidus on T2 than earlier scans. This is best explained by:",
    "options": {
      "A": "calcium deposition, which always indicates a metabolic disorder of the pallidus",
      "B": "iron accumulation with age, which shortens T2 in the basal ganglia",
      "C": "loss of myelin in the pallidus, which makes T2 signal darker with age",
      "D": "gadolinium retention from earlier scans, which darkens T2 images in the pallidus"
    },
    "answer": "B",
    "explanation": "Calcification can occur in the pallidus but is common and incidental and does not always signify disease. Myelin loss would tend to brighten white matter on T2, not darken the pallidus. Gadolinium shortens T1 and is not the explanation for the normal T2 darkening seen with age.",
    "id": 37
  },
  {
    "domain": "reading_mri_space",
    "chapter": 4,
    "question": "Which structure lies directly within the calcarine fissure and helps identify it on imaging?",
    "options": {
      "A": "The calcarine branch of the posterior cerebral artery, which follows the fissure",
      "B": "The pericallosal branch of the anterior cerebral artery, which follows the callosal sulcus",
      "C": "The anterior choroidal artery, which runs beside the choroid fissure and temporal horn",
      "D": "The superior anastomotic vein, which crosses the frontoparietal convexity toward the sagittal sinus"
    },
    "answer": "A",
    "explanation": "The pericallosal branch marks the callosal sulcus and cingulate region. The anterior choroidal artery follows the choroid fissure and not the occipital region. The superior anastomotic vein lies on the convexity of the frontal and parietal lobes and has no relation to the calcarine fissure.",
    "id": 38
  },
  {
    "domain": "reading_mri_space",
    "chapter": 4,
    "question": "A prior scan shows a pineal cyst unchanged at 8 millimeters, and the current scan shows the same cyst with no mass effect on the tectum. What is the best management?",
    "options": {
      "A": "Immediate surgery, because every pineal cyst should be removed before it enlarges",
      "B": "Immediate biopsy, because a cyst with a thin enhancing rim is likely a germinoma",
      "C": "Annual contrast scans for life, because pineal cysts regularly progress to tumors",
      "D": "Report as a stable benign variant, and reserve follow-up for symptoms or growth"
    },
    "answer": "D",
    "explanation": "Small, stable pineal cysts without mass effect are common and are generally followed only if symptoms or enlargement occur. A thin enhancing rim can be normal in a pineal cyst and does not indicate germinoma. Pineal cysts do not routinely transform into tumors, so lifelong imaging is unwarranted.",
    "id": 39
  },
  {
    "domain": "reading_mri_space",
    "chapter": 4,
    "question": "An automated tool reports a large ventricular volume in a child, and the images show a cavum septi pellucidi counted as ventricle. What is the best response?",
    "options": {
      "A": "Accept the report, because automated tools always label ventricular fluid correctly",
      "B": "Discard the scan, because any variant makes all automated measurement invalid",
      "C": "Correct the label and recompute, because the cavum is not part of the ventricular system",
      "D": "Treat the child for hydrocephalus, because a large fluid volume indicates raised pressure"
    },
    "answer": "C",
    "explanation": "Automated tools can mislabel variants, so uncritical acceptance is unsafe. A single variant does not make all measurement invalid; only the affected label needs correction. Fluid volume counted from a cavum does not indicate raised pressure, and treatment should follow clinical and imaging evidence of hydrocephalus.",
    "id": 40
  },
  {
    "domain": "cortex",
    "chapter": 5,
    "question": "On an axial T1 image at the high convexity, a bracket-shaped groove curves up just behind the paracentral lobule on the medial surface. The central sulcus is most likely:",
    "options": {
      "A": "immediately in front of this groove, which is the marginal ramus of the cingulate sulcus",
      "B": "immediately behind this groove, which is the parieto-occipital sulcus near the midline",
      "C": "far in front of this groove, because the marginal ramus lies far from the central sulcus",
      "D": "absent in this hemisphere, because the marginal ramus replaces the central sulcus entirely"
    },
    "answer": "A",
    "explanation": "The bracket-shaped groove is the marginal ramus, not the parieto-occipital sulcus, which is deeper and lies further back. The central sulcus lies close to the marginal ramus, not far from it. The ramus does not replace the central sulcus, which is present in every hemisphere.",
    "id": 41
  },
  {
    "domain": "cortex",
    "chapter": 5,
    "question": "A trainee names the longest oblique sulcus on the convexity as central, but it joins a sulcus that runs toward the occipital pole. Which interpretation is most likely correct?",
    "options": {
      "A": "It is the central sulcus, because the central sulcus often joins the intraparietal sulcus",
      "B": "It is the precentral sulcus, because the precentral sulcus joins the lateral fissure",
      "C": "It is the superior frontal sulcus, because that sulcus runs toward the occipital pole",
      "D": "It is the postcentral sulcus, which often joins the intraparietal sulcus behind it"
    },
    "answer": "D",
    "explanation": "The central sulcus is separated from the intraparietal sulcus by the postcentral gyrus and sulcus. The precentral sulcus lies in the frontal lobe and does not typically join the lateral fissure. The superior frontal sulcus runs forward, not toward the occipital pole.",
    "id": 42
  },
  {
    "domain": "cortex",
    "chapter": 5,
    "question": "In a patient with a frontal tumor, the central sulcus appears to lie farther back than usual. What is the best next step?",
    "options": {
      "A": "Accept the position, because sulci never move in the presence of a mass or edema",
      "B": "Rename the sulcus, because the tumor changes which sulcus is the central one",
      "C": "Confirm with the marginal ramus and hand knob, since mass effect shifts sulci",
      "D": "Discard the scan, because anatomy cannot be identified near any mass lesion"
    },
    "answer": "C",
    "explanation": "Sulci can be displaced by a mass and by edema, so the position alone is not trustworthy. The tumor does not change which sulcus is central, only where it lies. Anatomy near a mass can usually still be identified with several independent signs, so discarding the scan is not needed.",
    "id": 43
  },
  {
    "domain": "cortex",
    "chapter": 5,
    "question": "The hand knob is best described on axial images as:",
    "options": {
      "A": "a deep V-shaped notch pointing toward the midline in the occipital lobe",
      "B": "an inverted omega fold of the precentral gyrus in the central region",
      "C": "a thin horizontal groove that crosses the corpus callosum in the middle",
      "D": "a bright ovoid structure at the base of the lateral fissure near the insula"
    },
    "answer": "B",
    "explanation": "A V-shaped notch in the occipital region describes the parieto-occipital sulcus. A groove crossing the callosum does not describe a cortical fold. The base of the lateral fissure contains the insula and the middle cerebral artery, not a motor landmark.",
    "id": 44
  },
  {
    "domain": "cortex",
    "chapter": 5,
    "question": "Which structure usually lies at the lower end of the central sulcus, joining the precentral and postcentral gyri?",
    "options": {
      "A": "The subcentral gyrus, a narrow bridge above the posterior lateral fissure",
      "B": "The angular gyrus, which lies behind the supramarginal gyrus in the parietal lobe",
      "C": "The paracentral lobule, which lies on the medial surface near the midline",
      "D": "The transverse temporal gyrus, which lies within the temporal lobe"
    },
    "answer": "A",
    "explanation": "The angular gyrus lies in the posterior parietal region, far behind the lower end of the central sulcus. The paracentral lobule is at the upper medial end of the central region. The transverse temporal gyrus lies in the temporal lobe within the lateral fissure and is not the connector between the pre- and postcentral gyri.",
    "id": 45
  },
  {
    "domain": "cortex",
    "chapter": 5,
    "question": "Which pair of sulci meets at an acute angle to form a Y on the midsagittal image?",
    "options": {
      "A": "The cingulate sulcus and the callosal sulcus above the corpus callosum",
      "B": "The central sulcus and the marginal ramus of the cingulate sulcus",
      "C": "The superior frontal sulcus and the precentral sulcus on the lateral surface",
      "D": "The parieto-occipital sulcus and the calcarine sulcus behind the precuneus"
    },
    "answer": "D",
    "explanation": "The cingulate and callosal sulci run parallel around the callosum and do not form a Y. The central sulcus and the marginal ramus are close but lie on different surfaces and do not join in this way. The superior frontal and precentral sulci form a T on the lateral surface, not a Y on the medial surface.",
    "id": 46
  },
  {
    "domain": "cortex",
    "chapter": 5,
    "question": "Which statement about the primary visual cortex and the calcarine sulcus is most accurate?",
    "options": {
      "A": "The cortex lies only inside the sulcus, with fixed borders that match across all people",
      "B": "The upper bank of the sulcus receives the upper visual field in a normal healthy brain",
      "C": "The cortex lines the sulcal banks and extends onto adjacent lips, with variable extent",
      "D": "The sulcus separates the precuneus from the cuneus on the medial hemisphere surface"
    },
    "answer": "C",
    "explanation": "The visual cortex is variable in its extent and is not confined to the sulcus. The upper bank receives the lower visual field, not the upper. It is the parieto-occipital sulcus, not the calcarine sulcus, that separates the precuneus from the cuneus.",
    "id": 47
  },
  {
    "domain": "cortex",
    "chapter": 5,
    "question": "Which description of the lateral fissure on the two sides is most accurate?",
    "options": {
      "A": "The right fissure is longer and more horizontal than the left, in most people",
      "B": "The left fissure is on average longer and flatter, and the right turns up earlier",
      "C": "The two fissures are mirror images, so one side can be used to predict the other side",
      "D": "The fissures are the same length, and any difference between them suggests disease"
    },
    "answer": "B",
    "explanation": "The usual statistical pattern is the reverse of a longer right fissure. The fissures are not mirror images, so one cannot be used to predict the other exactly. Asymmetry is common, and does not by itself indicate disease.",
    "id": 48
  },
  {
    "domain": "cortex",
    "chapter": 5,
    "question": "A report states that a lesion lies in the left precentral gyrus, with no mention of how this was determined. What is the best improvement?",
    "options": {
      "A": "State the sulcal landmarks and methods used, and give a level of confidence",
      "B": "Remove the gyrus name, and report only the distance from the midline",
      "C": "Add the template coordinates, because coordinates are more precise than anatomy",
      "D": "Defer to the automated label, because manual identification is never reproducible"
    },
    "answer": "A",
    "explanation": "A bare distance from the midline loses the anatomical meaning that the surgeon needs. Coordinates from a template do not capture individual sulcal anatomy and may be misleading. Manual identification, when documented, is reproducible and is the check on the automated label.",
    "id": 49
  },
  {
    "domain": "cortex",
    "chapter": 5,
    "question": "An automated parcellation labels the central sulcus in a patient with a large peri-Rolandic edema. What should the reader do?",
    "options": {
      "A": "Accept the label, because software labeling is independent of edema and mass effect",
      "B": "Replace the label with a coordinate from the template, because coordinates are objective",
      "C": "Use the label only for research, and take a clinical decision without any check",
      "D": "Check the label against the marginal ramus and hand knob, since edema distorts alignment"
    },
    "answer": "D",
    "explanation": "Software can be misled when edema flattens sulci and shifts landmarks. A template coordinate is a further inference and does not fix the problem. A clinical decision should rely on a verified identification, so the label should be checked and not set aside without a check.",
    "id": 50
  },
  {
    "domain": "cortex",
    "chapter": 6,
    "question": "On an axial image through the upper convexity, a posteriorly directed inverted omega shape marks the central sulcus. Which statement about this landmark is best?",
    "options": {
      "A": "It identifies the gyrus in front of it as the superior frontal gyrus in nearly all brains",
      "B": "The cortex inside the knob represents the contralateral hand, though individual patterns vary",
      "C": "It reliably separates the supplementary motor area from the pre-supplementary motor area in the same slice",
      "D": "Its presence proves that the left hemisphere is dominant for language in a right-handed adult"
    },
    "answer": "B",
    "explanation": "The gyrus in front of the knob is the precentral gyrus, and the knob does not name the superior frontal gyrus. The boundary between supplementary and pre-supplementary motor cortex lies on the medial surface and is placed by a vertical line through the anterior commissure, not by this lateral feature. Hand-knob anatomy says nothing about which hemisphere carries language, since dominance requires functional testing.",
    "id": 51
  },
  {
    "domain": "cortex",
    "chapter": 6,
    "question": "A patient has gaze deviation to the left and a fresh left frontal cortical infarct involving the caudal middle frontal gyrus. Which interpretation is most appropriate?",
    "options": {
      "A": "The eyes turn toward the injured side because the opposite frontal eye field is unopposed",
      "B": "The infarct has interrupted the pontine gaze center on the right, producing a lateral gaze palsy",
      "C": "Eye deviation is expected away from the injured hemisphere in every destructive cortical lesion",
      "D": "Eye deviation in cortical infarction is always permanent and does not recover over time"
    },
    "answer": "A",
    "explanation": "A pontine gaze lesion typically pushes the eyes away from the injured side, and nothing in this case suggests a pontine process. Destructive cortical lesions usually deviate the eyes toward the lesion, and it is irritative foci that deviate them away. The deviation tends to improve as other gaze systems compensate, so describing it as permanent is incorrect.",
    "id": 52
  },
  {
    "domain": "cortex",
    "chapter": 6,
    "question": "After resection of a medial superior frontal tumor, a patient has marked reduction in spontaneous movement and speech but good strength when asked. What is the most likely explanation?",
    "options": {
      "A": "A primary motor cortex injury that will leave permanent hemiplegia",
      "B": "Infarction of the internal capsule with disconnection from the corona radiata",
      "C": "Bilateral injury to the frontal eye fields causing a failure of voluntary gaze",
      "D": "A transient supplementary motor area syndrome that often recovers over weeks"
    },
    "answer": "D",
    "explanation": "Primary motor injury would cause weakness that persists on testing, which this patient does not show. An internal capsule infarct would produce dense contralateral weakness and would be visible on diffusion imaging. Reduced movement and speech with preserved strength after medial frontal resection is the typical supplementary motor syndrome and its recovery is expected.",
    "id": 53
  },
  {
    "domain": "cortex",
    "chapter": 6,
    "question": "On an axial image, a lesion lies in the frontal operculum between the anterior ascending ramus of the lateral fissure and the inferior precentral sulcus. Which gyral part does it most likely involve?",
    "options": {
      "A": "The pars orbitalis, which is the most inferior part of the inferior frontal gyrus",
      "B": "The pars triangularis, which lies between the horizontal and ascending rami",
      "C": "The pars opercularis, which lies behind the anterior ascending ramus of the fissure",
      "D": "The inferior part of the precentral gyrus, because the opercular portion is not frontal"
    },
    "answer": "C",
    "explanation": "The orbital part lies below the anterior horizontal ramus and therefore in front of and beneath the region described. The triangular part sits between the two anterior rami, which is farther forward than this lesion. The frontal operculum belongs to the frontal lobe and the inferior frontal gyrus, so treating it as the precentral gyrus misplaces it.",
    "id": 54
  },
  {
    "domain": "cortex",
    "chapter": 6,
    "question": "A 55-year-old right-handed man has a small cortical-based infarct confined to the left pars opercularis. A few days later he speaks fluently with only mild word-finding difficulty. What is the best conclusion?",
    "options": {
      "A": "The infarct proves that the left pars opercularis has no role in speech production at all in anyone",
      "B": "This is expected, since lasting nonfluent aphasia usually needs a larger perisylvian lesion",
      "C": "The recovery shows that the patient's language dominance must be in the right hemisphere",
      "D": "The clinical picture excludes any involvement of the underlying frontal white matter"
    },
    "answer": "B",
    "explanation": "Recovery after a small lesion does not mean the region has no role, only that the network can compensate. Good recovery does not establish right-hemisphere dominance, since compensation within left perisylvian cortex is common. A mild deficit does not exclude subtle white matter involvement, which is judged on imaging.",
    "id": 55
  },
  {
    "domain": "cortex",
    "chapter": 6,
    "question": "A report states that the language area has been defined from an AI overlay registered to a patient with a large left frontal mass. Which review step is most necessary?",
    "options": {
      "A": "Compare it with the sulcal anatomy in three planes and with the patient's own functional data",
      "B": "Accept the overlay because automated registration is always more accurate than the radiologist",
      "C": "Use the overlay without change because tumor edema cannot influence atlas registration",
      "D": "Replace the clinical language examination with the overlay to save time before surgery"
    },
    "answer": "A",
    "explanation": "A population map is a candidate and not a patient-specific result, so it should be checked against the actual anatomy and functional or stimulation data. Mass effect and edema distort registration and do influence the overlay. An overlay cannot substitute for a clinical language assessment, which tests deficits the image cannot show.",
    "id": 56
  },
  {
    "domain": "cortex",
    "chapter": 6,
    "question": "A radiologist wants to separate the pre-supplementary motor area from the supplementary motor area proper on a sagittal image. Which convention is most commonly used?",
    "options": {
      "A": "A horizontal line through the body of the corpus callosum marks the border between the two",
      "B": "The depth of the callosal sulcus defines the border in every patient examined",
      "C": "The central sulcus itself divides the two areas from each other cleanly",
      "D": "A vertical line through the anterior commissure, supplementary area proper behind"
    },
    "answer": "D",
    "explanation": "A horizontal line through the callosal body would divide dorsal from ventral territory rather than front from back. The callosal sulcus bounds the cingulate region and does not mark the supplementary boundary. The central sulcus lies on the lateral surface and separates frontal from parietal cortex, so it is not the supplementary divider.",
    "id": 57
  },
  {
    "domain": "cortex",
    "chapter": 6,
    "question": "Which description best fits a lesion in the dorsolateral prefrontal cortex?",
    "options": {
      "A": "Dense contralateral hemiparesis with a positive Babinski sign and little cognitive change",
      "B": "Isolated loss of the contralateral visual field with preserved reading and writing",
      "C": "A dysexecutive pattern with perseveration, poor set shifting, and impaired working memory",
      "D": "Fluent speech with poor comprehension and frequent substitution of unrelated words"
    },
    "answer": "C",
    "explanation": "Dense hemiparesis points to the primary motor strip or its descending fibers and does not typify prefrontal damage. Visual field loss arises in the optic radiation or the occipital lobe. Fluent speech with poor comprehension suggests a posterior temporal lesion, not a prefrontal one.",
    "id": 58
  },
  {
    "domain": "cortex",
    "chapter": 6,
    "question": "A 38-year-old left-handed woman has a lesion near the left inferior frontal gyrus. Which statement about language dominance is best?",
    "options": {
      "A": "Left-handers are right-hemisphere dominant for language without exception in every case",
      "B": "Dominance cannot be assumed from handedness, so functional mapping or stimulation is advised",
      "C": "The larger left pars triangularis proves dominance in the individual patient examined",
      "D": "Right-handed patients never have right-hemisphere or bilateral language representation after injury"
    },
    "answer": "B",
    "explanation": "Most left-handers are still left-dominant, so a rule of universal right dominance is false. Anatomic size asymmetry is a group tendency with large overlap and cannot decide dominance for one person. Early injury can shift language even in right-handers, so exceptions occur.",
    "id": 59
  },
  {
    "domain": "cortex",
    "chapter": 6,
    "question": "On a thin axial T1 volume, the precentral sulcus appears interrupted and the precentral gyrus seems to continue into the middle frontal gyrus. What is the best next step?",
    "options": {
      "A": "Follow the central sulcus sagittally and confirm which gyrus lies directly in front of it",
      "B": "Label the continuous gyrus as precentral all the way forward and proceed with the report",
      "C": "Assume the patient has a congenital malformation of cortical development and request more tests",
      "D": "Remove the premotor label and describe the region only as normal frontal lobe"
    },
    "answer": "A",
    "explanation": "Naming the continuous strip as precentral would carry the error forward because the interruption is an ordinary variant. An interrupted sulcus is common and does not suggest a malformation without other findings. Omitting the premotor label discards useful localization instead of resolving the ambiguity.",
    "id": 60
  },
  {
    "domain": "cortex",
    "chapter": 7,
    "question": "A radiologist wants to name the gyrus that caps the end of the superior temporal sulcus. Which gyrus is it?",
    "options": {
      "A": "The supramarginal gyrus, which wraps around the posterior end of the lateral fissure",
      "B": "The postcentral gyrus, which lies directly behind the central sulcus of the hemisphere",
      "C": "The angular gyrus, which caps the posterior end of the superior temporal sulcus",
      "D": "The precuneus, which lies on the medial surface behind the paracentral lobule"
    },
    "answer": "C",
    "explanation": "The supramarginal gyrus wraps the end of the lateral fissure and not the temporal sulcus. The postcentral gyrus lies between the central and postcentral sulci and contains primary somatosensory cortex. The precuneus belongs to the medial surface and has no relation to the superior temporal sulcus.",
    "id": 61
  },
  {
    "domain": "cortex",
    "chapter": 7,
    "question": "A patient has intact light touch and pain but cannot recognize a coin by feel and cannot identify numbers drawn on the palm. Where is the lesion most likely located?",
    "options": {
      "A": "The thalamic relay nucleus, with dense loss of all sensory modalities across the hemibody",
      "B": "The contralateral postcentral gyrus, with discrimination affected more than basic touch",
      "C": "The primary visual cortex, with secondary effects on tactile object naming and recognition",
      "D": "The cervical dorsal columns, with symmetric loss of vibration sense in both hands"
    },
    "answer": "B",
    "explanation": "A thalamic lesion typically causes a dense loss involving all modalities. A visual cortex lesion changes vision and does not cause astereognosis with preserved touch. A dorsal column lesion in the neck would produce loss of vibration and position on one or both sides below the level, with a different pattern from cortical sensory loss.",
    "id": 62
  },
  {
    "domain": "cortex",
    "chapter": 7,
    "question": "Which finding most strongly points to a lesion of the left supramarginal gyrus and its connections?",
    "options": {
      "A": "Cannot demonstrate hammering on command despite normal strength and spontaneous tool use",
      "B": "Failure to notice objects on the left side of the visual scene despite full visual fields",
      "C": "Loss of vision in the lower left quarter of both eyes with preserved reading ability",
      "D": "Marked weakness of the right hand with brisk reflexes and an upgoing toe sign on testing"
    },
    "answer": "A",
    "explanation": "Neglect of the left side usually follows right hemisphere damage and is not the typical consequence of a left supramarginal lesion. A visual quadrant defect involves the optic radiation or visual cortex, not praxis. Marked weakness with brisk reflexes and an upgoing toe suggests corticospinal tract involvement and does not describe an isolated disorder of skilled movement.",
    "id": 63
  },
  {
    "domain": "cortex",
    "chapter": 7,
    "question": "A patient with severe hypotension has bilateral parieto-occipital watershed infarcts and now cannot reach accurately for objects, sees only one object at a time, and cannot shift gaze to a target on command. Which syndrome is this?",
    "options": {
      "A": "Gerstmann syndrome, which requires finger agnosia, agraphia, acalculia, and left-right confusion",
      "B": "Anton syndrome, which is denial of blindness in a patient with cortical blindness and no insight",
      "C": "Pure alexia, which is an isolated loss of reading with preserved writing and speaking ability",
      "D": "Balint syndrome, combining simultanagnosia, optic ataxia, and disordered voluntary eye movement"
    },
    "answer": "D",
    "explanation": "The tetrad of finger agnosia, agraphia, acalculia and right-left confusion belongs to the left angular region and is not what is described here. Denial of blindness in a patient who cannot see is a different problem from a limited scene and misreaching. An isolated loss of reading with preserved writing is a reading disorder that does not include misreaching or disordered gaze.",
    "id": 64
  },
  {
    "domain": "cortex",
    "chapter": 7,
    "question": "After a right inferior parietal and temporoparietal infarct, a patient ignores the left side of space but has normal visual fields on confrontation of each eye. What is the best interpretation?",
    "options": {
      "A": "A homonymous hemianopia that has been misdiagnosed because the eyes were tested separately on examination",
      "B": "A lesion of the right optic nerve that produces an apparent left-sided deficit of vision",
      "C": "Neglect, a network syndrome of failed attention to contralateral space despite intact vision",
      "D": "A psychological reaction with no anatomic basis that does not require imaging correlation"
    },
    "answer": "C",
    "explanation": "True hemianopia would show a field deficit on testing, and the patient's fields are normal. A lesion of one optic nerve would reduce vision in one eye and does not produce a lateralized failure of attention. Attributing neglect to a purely psychological cause ignores the well-described lesion pattern and delays the correct work-up.",
    "id": 65
  },
  {
    "domain": "cortex",
    "chapter": 7,
    "question": "Which statement about Gerstmann syndrome is most accurate?",
    "options": {
      "A": "It is a single-gyrus disorder that always follows a lesion of the right superior parietal lobule region",
      "B": "It is a cluster of four findings tied to the left inferior parietal lobule, with debated specificity",
      "C": "It is diagnosed on imaging alone whenever the left angular gyrus is found to be atrophic",
      "D": "It is a form of cortical blindness caused by bilateral lesions of the occipital lobes"
    },
    "answer": "B",
    "explanation": "The cluster is linked to the left hemisphere, not the right superior lobule, and it is not tied to a single gyrus. A diagnosis rests on the clinical examination, and atrophy of one gyrus does not establish it. Blindness from occipital damage is a visual syndrome and has no relation to the cluster of finger, writing, calculation and orientation findings.",
    "id": 66
  },
  {
    "domain": "cortex",
    "chapter": 7,
    "question": "A deep white matter lesion lies lateral to the body of the lateral ventricle in the parietal lobe. Which visual field defect is most plausible?",
    "options": {
      "A": "A contralateral inferior quadrantanopia, from interruption of superior fibers of the optic radiation",
      "B": "A contralateral superior quadrantanopia, from interruption of fibers that loop around the temporal horn",
      "C": "A bitemporal hemianopia, from interruption of crossing fibers in the optic chiasm",
      "D": "A central scotoma, from damage to the macula of the contralateral eye"
    },
    "answer": "A",
    "explanation": "The superior-field defect belongs to the fibers that loop forward through the temporal lobe, which are not the ones traveling through parietal white matter. Bitemporal loss arises in the chiasm, far from the parietal lobe. A central scotoma comes from macular or optic nerve disease and does not follow a deep parietal lesion.",
    "id": 67
  },
  {
    "domain": "cortex",
    "chapter": 7,
    "question": "In a patient with a progressive visuospatial disorder, MRI shows atrophy of the parieto-occipital and occipitotemporal cortex with relative sparing of the hippocampus. Which interpretation is most appropriate?",
    "options": {
      "A": "The pattern is diagnostic of corticobasal degeneration and excludes Alzheimer pathology",
      "B": "The pattern is typical of normal aging and needs no further evaluation or correlation",
      "C": "The pattern is typical of mesial temporal sclerosis and suggests a surgical epilepsy work-up",
      "D": "The pattern suggests posterior cortical atrophy, most often caused by Alzheimer pathology"
    },
    "answer": "D",
    "explanation": "Corticobasal degeneration tends to be asymmetric with prominent limb apraxia, and the pattern does not exclude Alzheimer pathology, which is the most common cause of this phenotype. Normal aging does not typically produce focal posterior atrophy with disabling visuospatial symptoms. Mesial temporal sclerosis involves the hippocampus, which is spared here.",
    "id": 68
  },
  {
    "domain": "cortex",
    "chapter": 7,
    "question": "An AI tool reports a 92 percent probability of left neglect from lesion location on a patient with a right parietal tumor. What is the best use of that output?",
    "options": {
      "A": "Enter neglect as a confirmed diagnosis in the impression of the report without examination",
      "B": "Replace the bedside neglect examination with the output to speed the clinical work-up",
      "C": "Treat it as a prompt to examine the patient, since maps describe groups, not individuals",
      "D": "Ignore it entirely because lesion-symptom maps have no relation to real anatomy or disease"
    },
    "answer": "C",
    "explanation": "Writing a diagnosis based on a probability would assert a deficit that no one has examined. A model cannot replace a bedside assessment, which captures what the image cannot. The maps do carry real anatomic information drawn from many patients, so dismissing them is also incorrect, but they do not describe this patient.",
    "id": 69
  },
  {
    "domain": "cortex",
    "chapter": 7,
    "question": "On an axial image the postcentral sulcus is fragmented. A reader counting sulci from the occipital lobe forward labels the wrong gyrus as postcentral. What approach best prevents this?",
    "options": {
      "A": "Count from the parieto-occipital sulcus, because it is always the most reliable landmark",
      "B": "Start at the central sulcus, count backward, and cross-check with the marginal ramus",
      "C": "Use the width of the gyrus alone, since the postcentral gyrus is always the narrowest",
      "D": "Ignore the sulci and rely on the automated atlas label without any review"
    },
    "answer": "B",
    "explanation": "Counting from the back inherits the fragmentation problem the stem describes. Gyral width varies too much between people to be used on its own. An unreviewed atlas label can repeat the error, especially when sulci are interrupted or distorted by a lesion.",
    "id": 70
  },
  {
    "domain": "cortex",
    "chapter": 8,
    "question": "On an axial image through the temporal horn, a radiologist wants to separate the fusiform gyrus from the parahippocampal gyrus. Which sulcus lies between them?",
    "options": {
      "A": "The superior temporal sulcus, which runs along the lateral surface below the lateral fissure",
      "B": "The occipitotemporal sulcus, which lies on the lateral side of the fusiform gyrus",
      "C": "The inferior temporal sulcus, which marks the border between the middle and inferior gyri",
      "D": "The collateral sulcus, which separates the fusiform gyrus from the parahippocampal gyrus"
    },
    "answer": "D",
    "explanation": "The superior temporal sulcus lies on the lateral surface and divides the superior and middle temporal gyri. The occipitotemporal sulcus lies on the lateral side of the fusiform gyrus and separates it from the inferior temporal gyrus. The inferior temporal sulcus is also lateral and divides the middle and inferior temporal gyri.",
    "id": 71
  },
  {
    "domain": "cortex",
    "chapter": 8,
    "question": "A reader notes two transverse gyri in the left lateral fissure and one on the right. What is the best interpretation?",
    "options": {
      "A": "A congenital malformation of cortical development that requires urgent surgical consultation",
      "B": "A sign of early Alzheimer disease that is specific to the left hemisphere in adults",
      "C": "A common duplication of Heschl gyrus that changes how the planum temporale is measured",
      "D": "A postoperative change from earlier temporal lobe surgery performed on the left side"
    },
    "answer": "C",
    "explanation": "Duplicated Heschl gyri are a common normal variant and do not indicate malformation. They are not a marker of Alzheimer disease. Postoperative change would show a resection cavity or scar, which is not described, and a duplicated gyrus has no relation to surgery.",
    "id": 72
  },
  {
    "domain": "cortex",
    "chapter": 8,
    "question": "An epilepsy protocol shows an apparent small hippocampus on one side, but the head is tilted and the coronal plane is oblique to the hippocampal long axis. What should the reader do first?",
    "options": {
      "A": "Report hippocampal atrophy immediately because any asymmetry between the sides is abnormal",
      "B": "Reformat perpendicular to the hippocampal long axis and compare matching levels on both sides",
      "C": "Request surgical resection at once because the finding must represent mesial temporal sclerosis",
      "D": "Dismiss the finding entirely because oblique planes can never show the hippocampus well"
    },
    "answer": "B",
    "explanation": "Asymmetry can arise from tilt and level mismatch, so calling it atrophy before correcting the plane risks a false report. Surgery should never be recommended on a single image with a technical explanation available. Oblique images can still show the hippocampus once the data are reformatted correctly, so dismissal is not required.",
    "id": 73
  },
  {
    "domain": "cortex",
    "chapter": 8,
    "question": "After an anterior temporal lobectomy a patient has a contralateral superior quadrantanopia. Which structure was most likely damaged?",
    "options": {
      "A": "Meyer loop, the inferior fibers of the optic radiation looping around the temporal horn",
      "B": "The optic chiasm, which carries crossing nasal retinal fibers to both of the optic tracts",
      "C": "The upper calcarine cortex, which receives the lower visual field fibers above the sulcus",
      "D": "The lateral geniculate nucleus, which relays optic tract fibers to the radiation"
    },
    "answer": "A",
    "explanation": "Chiasmal injury produces a bitemporal pattern, not a quadrant loss on one side. Damage to the upper bank of the calcarine cortex would affect the lower visual field, the opposite quadrant. A geniculate lesion typically produces a more complete or wedge-shaped field defect and does not follow an anterior temporal resection.",
    "id": 74
  },
  {
    "domain": "cortex",
    "chapter": 8,
    "question": "A patient has normal pure-tone audiometry but trouble understanding speech in noise and localizing sound after a lesion of one auditory cortex. What explains the preserved hearing thresholds?",
    "options": {
      "A": "The cochlea projects only to the opposite hemisphere, so one lesion spares hearing",
      "B": "The medial geniculate nucleus is bypassed in the auditory pathway entirely",
      "C": "Heschl gyrus is not involved in hearing and instead serves only the sense of balance",
      "D": "Each ear projects to both auditory cortices, so one lesion rarely raises thresholds"
    },
    "answer": "D",
    "explanation": "The auditory pathway has substantial bilateral representation, not a purely crossed one. The medial geniculate nucleus is a relay on the route to the cortex and is not bypassed. Heschl gyrus is the site of primary auditory cortex and has no special role in balance.",
    "id": 75
  },
  {
    "domain": "cortex",
    "chapter": 8,
    "question": "A 62-year-old right-handed man has fluent speech with poor comprehension and substitutes wrong words. MRI shows an infarct in the left posterior superior and middle temporal region. Which interpretation is best?",
    "options": {
      "A": "A nonfluent aphasia, because the lesion lies in the inferior frontal gyrus of that side",
      "B": "A pure motor deficit of speech with normal comprehension of spoken language and words",
      "C": "A posterior temporal pattern consistent with fluent aphasia and impaired comprehension",
      "D": "A right hemisphere syndrome of neglect with otherwise intact language processing skills"
    },
    "answer": "C",
    "explanation": "The lesion described lies in the temporal lobe and not in the inferior frontal gyrus, so nonfluent aphasia is not expected. A motor speech problem would leave comprehension intact, which the stem excludes. Neglect arises from right hemisphere damage and is not described here.",
    "id": 76
  },
  {
    "domain": "cortex",
    "chapter": 8,
    "question": "Which feature best distinguishes the uncal recess on a coronal image?",
    "options": {
      "A": "It is a deep sulcus separating the fusiform gyrus from the inferior temporal gyrus",
      "B": "It is a thin cleft of fluid separating the amygdala from the hippocampal head",
      "C": "It is the groove through which choroid plexus enters the body of the temporal horn",
      "D": "It is a band of white matter running between the insula and the temporal horn"
    },
    "answer": "B",
    "explanation": "The uncal recess is a cerebrospinal fluid cleft and is not a sulcus between lateral gyri. The choroidal fissure, not the uncal recess, is the cleft through which choroid plexus enters the temporal horn. The temporal stem is the white matter band between the insula and temporal horn.",
    "id": 77
  },
  {
    "domain": "cortex",
    "chapter": 8,
    "question": "A patient has progressive loss of word and object meaning with fluent, effortless speech and good repetition. MRI shows asymmetric left anterior temporal atrophy. What is the best summary?",
    "options": {
      "A": "A pattern fitting semantic variant primary progressive aphasia, to be confirmed clinically",
      "B": "A pattern that proves Alzheimer disease simply because the temporal lobe is involved",
      "C": "A pattern typical of an isolated conduction aphasia from a dorsal pathway lesion on the left",
      "D": "A pattern caused by an acute stroke in the right middle cerebral artery territory"
    },
    "answer": "A",
    "explanation": "Involvement of the temporal lobe alone does not establish Alzheimer disease, which usually begins in the entorhinal cortex and hippocampus. Conduction aphasia shows poor repetition with preserved comprehension, which is the opposite of this picture. A right-sided stroke would not explain left-predominant anterior temporal atrophy that progresses over time.",
    "id": 78
  },
  {
    "domain": "cortex",
    "chapter": 8,
    "question": "An automated tool reports a small right hippocampal volume to two decimal places. What is the best next step?",
    "options": {
      "A": "Accept the number because decimal precision shows that the segmentation result is reliable",
      "B": "Treat the volume as a diagnosis of mesial temporal sclerosis without any further review",
      "C": "Delete the measurement from the report because tools cannot segment the hippocampus at all",
      "D": "Review the mask in oblique planes and compare it with the image and clinical picture"
    },
    "answer": "D",
    "explanation": "Decimal precision does not reflect real accuracy when boundaries are conventions and the plane may be tilted. A single volume does not make a diagnosis and requires correlation. These tools can be useful when checked, so rejecting them outright discards helpful information.",
    "id": 79
  },
  {
    "domain": "cortex",
    "chapter": 8,
    "question": "A child has fever, confusion, and seizures. MRI shows asymmetric hyperintensity with restricted diffusion in the medial temporal lobes, insula, and cingulate gyrus. Which diagnosis should be considered urgently?",
    "options": {
      "A": "Posterior cerebral artery infarction, which follows a sharply defined arterial territory",
      "B": "Hippocampal sclerosis, which is a chronic condition that does not present with fever",
      "C": "Herpes simplex encephalitis, which favors the limbic and medial temporal regions",
      "D": "Semantic dementia, a slowly progressive disorder that would be rare in a child"
    },
    "answer": "C",
    "explanation": "A posterior cerebral infarct typically involves a vascular territory and does not explain a limbic pattern with fever. Hippocampal sclerosis is chronic and does not present with a febrile encephalopathy. Semantic dementia is a slowly progressive disorder of adulthood and does not cause acute febrile illness.",
    "id": 80
  },
  {
    "domain": "cortex",
    "chapter": 9,
    "question": "On a sagittal image through the medial hemisphere, a radiologist looks for primary visual cortex. Which statement is most accurate?",
    "options": {
      "A": "It lies mostly in the banks of the calcarine sulcus, with cuneus above and lingual gyrus below",
      "B": "It lies mostly in the banks of the parieto-occipital sulcus, between the precuneus and the cuneus",
      "C": "It lies mostly in the collateral sulcus, between the lingual and parahippocampal gyri of the lobe",
      "D": "It lies at the lunate sulcus, which is the reliable human landmark for the edge of striate cortex"
    },
    "answer": "A",
    "explanation": "The parieto-occipital sulcus marks the boundary between the parietal and occipital lobes and does not contain the striate cortex. The collateral sulcus separates the lingual and fusiform cortex from the parahippocampal gyrus and lies below the primary visual area. A lunate sulcus is prominent in apes, but in humans it is inconsistent and is not a dependable landmark for the border of V1.",
    "id": 81
  },
  {
    "domain": "cortex",
    "chapter": 9,
    "question": "A patient with a left posterior cerebral artery infarct has a right homonymous hemianopia but preserves the central 5 degrees of vision. What is the most likely explanation?",
    "options": {
      "A": "The macula is represented in the most anterior calcarine cortex, which the infarct spared",
      "B": "Foveal fibers bypass the lateral geniculate nucleus and project directly to the pulvinar region",
      "C": "The opposite optic tract carries crossed foveal fibers that were not injured by the infarct",
      "D": "The pole receives collateral supply from middle cerebral artery branches, which can spare it"
    },
    "answer": "D",
    "explanation": "The macula is represented at the occipital pole and the posterior calcarine cortex, while the far periphery lies anteriorly. Foveal fibers do synapse in the lateral geniculate nucleus, so they do not bypass it. The tract on the other side is not the one that carries the affected field, and it would not explain a cortical infarct pattern.",
    "id": 82
  },
  {
    "domain": "cortex",
    "chapter": 9,
    "question": "A lesion confined to the lower bank of the right calcarine sulcus, within the lingual gyrus, would most likely produce which field defect?",
    "options": {
      "A": "A left inferior quadrantanopia that is highly congruous in the two eyes",
      "B": "A right superior quadrantanopia that is incongruous between the two eyes",
      "C": "A left superior quadrantanopia that is highly congruous in the two eyes",
      "D": "A bitemporal hemianopia with sparing of the nasal field in each eye"
    },
    "answer": "C",
    "explanation": "The upper bank represents the lower field, so an inferior defect would suggest a cuneus lesion instead. A right-sided defect is not expected from a right hemisphere lesion, which affects the left field. Bitemporal loss arises at the chiasm and does not follow a lesion in the cortex of one hemisphere.",
    "id": 83
  },
  {
    "domain": "cortex",
    "chapter": 9,
    "question": "A patient with bilateral ventral occipitotemporal infarcts cannot recognize familiar faces or name objects, but reaches accurately for a cup. Which interpretation fits best?",
    "options": {
      "A": "Dorsal stream damage with loss of visually guided reaching and preserved recognition",
      "B": "Ventral stream damage with preserved dorsal function for visually guided action",
      "C": "Complete destruction of primary visual cortex, producing a dense cortical blindness",
      "D": "A purely optic nerve disorder that has removed the vision of both eyes entirely"
    },
    "answer": "B",
    "explanation": "Dorsal stream injury would impair reaching and spatial action and would not leave recognition as the main deficit. Complete destruction of primary visual cortex would cause blindness, and the patient can see well enough to reach. An optic nerve disorder would affect vision before cortex, and would not leave a patient able to reach accurately while failing to recognize.",
    "id": 84
  },
  {
    "domain": "cortex",
    "chapter": 9,
    "question": "A patient has loss of the far temporal field in one eye only, with all other fields normal and no ocular abnormality. Where is the lesion most likely located?",
    "options": {
      "A": "The anterior calcarine cortex on the opposite side, in the monocular crescent",
      "B": "The posterior occipital pole on the same side as the eye with the missing field area",
      "C": "The optic chiasm, where the crossing nasal fibers lie in the midline of the pathway",
      "D": "The lateral geniculate nucleus on the side of the missing field of the affected eye"
    },
    "answer": "A",
    "explanation": "The occipital pole represents the central field, so a lesion there would produce a central scotoma rather than loss of the far periphery. Chiasmal damage causes a bitemporal pattern involving both eyes. A geniculate lesion causes a homonymous defect in both eyes, not a monocular peripheral crescent.",
    "id": 85
  },
  {
    "domain": "cortex",
    "chapter": 9,
    "question": "A reader wants to decide whether a homonymous hemianopia comes from an anterior or a posterior lesion along the pathway. Which feature is most useful?",
    "options": {
      "A": "Incongruous defects are typical of occipital cortical lesions, while congruous defects favor the optic tract",
      "B": "The presence of macular sparing proves that the lesion lies in the optic tract",
      "C": "A monocular field defect is the usual pattern for a posterior lesion of one hemisphere",
      "D": "Highly congruous defects favor lesions of the posterior radiation or the occipital cortex"
    },
    "answer": "D",
    "explanation": "Tract lesions are incongruous and cortical lesions are congruous, so the proposed relationship is reversed. Macular sparing suggests a cortical or radiation lesion and would not be expected from a tract lesion. A monocular defect indicates a lesion before the chiasm, not one in a single hemisphere.",
    "id": 86
  },
  {
    "domain": "cortex",
    "chapter": 9,
    "question": "On 7 tesla imaging of the calcarine cortex, a thin line appears within the cortex. What does it most likely represent?",
    "options": {
      "A": "A thin layer of cerebrospinal fluid within the calcarine sulcus of the cortex",
      "B": "A fiber bundle from the optic radiation passing into the adjacent sagittal stratum",
      "C": "The line of Gennari, a band of myelinated fibers in layer IV of striate cortex",
      "D": "A small cortical vein running through the lingual gyrus parallel to the sulcus"
    },
    "answer": "C",
    "explanation": "Cerebrospinal fluid in the sulcus appears as a bright or dark space on a different scale and lies between the banks, not within the cortical ribbon. The optic radiation lies in white matter lateral to the occipital horn and not inside the cortex. A vein could produce a linear signal, but the stereotyped position within the cortical ribbon of V1 identifies the myelinated band.",
    "id": 87
  },
  {
    "domain": "cortex",
    "chapter": 9,
    "question": "After bilateral occipital infarcts, a patient cannot see but insists he can see and describes the room in detail. Pupillary light reflexes are normal. What is the best term?",
    "options": {
      "A": "Balint syndrome, because the patient cannot perceive more than one object at a time",
      "B": "Anton syndrome, a denial of blindness with cortical blindness after occipital damage",
      "C": "Riddoch phenomenon, because the patient perceives movement in an otherwise blind field",
      "D": "Pure alexia, because the patient has trouble reading and not other visual function"
    },
    "answer": "B",
    "explanation": "Balint syndrome involves simultanagnosia, misreaching and impaired gaze, and the patient here is blind. The Riddoch phenomenon describes preserved awareness of moving stimuli, which is not the same as denial and confabulation. Pure alexia is a reading disorder with preserved vision and does not match a blind patient who describes imagined scenes.",
    "id": 88
  },
  {
    "domain": "cortex",
    "chapter": 9,
    "question": "An AI model predicts a left homonymous hemianopia from the lesion mask in a patient with a right occipital tumor, but perimetry shows only a superior quadrantanopia. What is the best response?",
    "options": {
      "A": "Trust the perimetry, recheck the lesion against the calcarine banks, and note the gap",
      "B": "Report the predicted hemianopia in the impression and ignore the perimetry result entirely",
      "C": "Discard the MRI because the model and the patient disagree on the field defect now",
      "D": "Repeat the model with a different atlas until the prediction finally matches the patient"
    },
    "answer": "A",
    "explanation": "A prediction cannot override a measurement, so reporting the model result would assert a defect the patient does not have. The image remains valid and carries real anatomic information, so discarding it is not warranted. Changing atlases until an output fits is a form of tuning to the answer and does not test the original prediction.",
    "id": 89
  },
  {
    "domain": "cortex",
    "chapter": 9,
    "question": "A man has a new right homonymous hemianopia, and he can see words but cannot read them, although he writes normally. MRI shows a left occipital and splenial infarct. What is the mechanism?",
    "options": {
      "A": "A conduction aphasia from damage to the arcuate fasciculus in the left hemisphere",
      "B": "A Gerstmann syndrome from a lesion of the left angular gyrus and nearby cortex",
      "C": "A Wernicke aphasia from a lesion of the left posterior superior temporal gyrus",
      "D": "A disconnection of intact right visual cortex from left-hemisphere language areas"
    },
    "answer": "D",
    "explanation": "Conduction aphasia affects repetition and does not explain a visual field loss with alexia. Gerstmann syndrome includes agraphia, which this patient does not have. A Wernicke aphasia would impair spoken comprehension and writing, whereas this man speaks and writes normally and cannot read.",
    "id": 90
  },
  {
    "domain": "cortex",
    "chapter": 10,
    "question": "On an axial image of the insula, which sulcus separates the anterior short gyri from the posterior long gyri?",
    "options": {
      "A": "The circular sulcus, which outlines the island along its anterior, superior and inferior edges",
      "B": "The central sulcus of the insula, which runs obliquely across the island toward its apex",
      "C": "The olfactory sulcus, which runs along the underside of the frontal lobe near the midline",
      "D": "The limen insulae, which is a ridge near the anterior and inferior edge of the island"
    },
    "answer": "B",
    "explanation": "The circular sulcus is the boundary around the island and does not divide it. The olfactory sulcus belongs to the orbital surface of the frontal lobe and houses the olfactory tract. The limen insulae is a ridge at the junction of the insula and orbitofrontal surface, not a sulcus that splits the gyri.",
    "id": 91
  },
  {
    "domain": "cortex",
    "chapter": 10,
    "question": "A man awakens after rupture of an anterior communicating artery aneurysm and is alert but does not speak or move spontaneously. MRI shows infarcts in both medial frontal regions and anterior cingulate gyri. What is the best interpretation?",
    "options": {
      "A": "Akinetic mutism from bilateral anterior cingulate and medial frontal injury",
      "B": "Pure word deafness from bilateral lesions of the temporal operculum and nearby cortex",
      "C": "Cortical blindness from bilateral occipital infarcts after a basilar artery occlusion",
      "D": "Anton syndrome with denial of a visual deficit and fluent, confident confabulation"
    },
    "answer": "A",
    "explanation": "Pure word deafness involves failed speech perception from auditory cortex lesions, and the patient here is alert but silent and still. Cortical blindness follows occipital injury and is not described. Anton syndrome requires blindness with denial and fluent description, which does not fit the picture of reduced speech and movement.",
    "id": 92
  },
  {
    "domain": "cortex",
    "chapter": 10,
    "question": "A radiologist sees a second sulcus running above and parallel to the cingulate sulcus on the medial surface. What is the most appropriate description?",
    "options": {
      "A": "A pathological cleft produced by an old infarct above the cingulate gyrus of the hemisphere",
      "B": "A deep fissure that separates the precuneus from the cuneus in the posterior hemisphere",
      "C": "The callosal sulcus, which lies below the cingulate gyrus and above the corpus callosum",
      "D": "A paracingulate sulcus, a common variant that can shift anterior cingulate atlas labels"
    },
    "answer": "D",
    "explanation": "An old infarct would show tissue loss or gliosis and would not form a regular sulcus parallel to the cingulate sulcus. The sulcus between the precuneus and cuneus is the parieto-occipital sulcus, which lies behind. The callosal sulcus lies beneath the cingulate gyrus, not above the cingulate sulcus.",
    "id": 93
  },
  {
    "domain": "cortex",
    "chapter": 10,
    "question": "A patient has an acute infarct involving the insular cortex and the lateral frontal and temporal opercula. Which vessel is most likely occluded?",
    "options": {
      "A": "The anterior cerebral artery, whose pericallosal branch runs above the corpus callosum",
      "B": "The posterior cerebral artery, whose calcarine branch supplies the occipital cortex",
      "C": "The middle cerebral artery, in its insular branches within the lateral fissure",
      "D": "The anterior choroidal artery, whose branches supply the posterior limb of the capsule"
    },
    "answer": "C",
    "explanation": "The anterior cerebral artery supplies the medial frontal and cingulate cortex, not the insula. The posterior cerebral artery supplies the occipital and inferior temporal regions. The anterior choroidal artery supplies deep structures and parts of the medial temporal lobe and would not explain a cortical infarct limited to the insula and opercula.",
    "id": 94
  },
  {
    "domain": "cortex",
    "chapter": 10,
    "question": "A patient after a frontal injury is impulsive, makes poor social judgments, and cannot detect the odor of coffee, with preserved memory and language. Which region is most likely involved?",
    "options": {
      "A": "The retrosplenial cortex, with disrupted scene memory and spatial orientation as the result",
      "B": "The orbitofrontal cortex and olfactory structures on the underside of the frontal lobe",
      "C": "The posterior insula, with altered pain and temperature perception as the only deficit",
      "D": "The frontal eye field, with failure of contralateral voluntary saccades and gaze shifts"
    },
    "answer": "B",
    "explanation": "Retrosplenial damage is linked to spatial and scene memory, not impulsivity and anosmia. Posterior insular damage alters pain and temperature perception rather than judgment. Damage to the frontal eye field affects gaze and does not cause disinhibition or loss of smell.",
    "id": 95
  },
  {
    "domain": "cortex",
    "chapter": 10,
    "question": "On a sagittal image, a lesion lies directly behind and below the splenium of the corpus callosum within the callosal sulcus. Which cortex is most likely involved?",
    "options": {
      "A": "The retrosplenial cortex, which is continuous with the isthmus of the cingulate gyrus",
      "B": "The subgenual cingulate cortex, which lies beneath the genu of the corpus callosum in front",
      "C": "The midcingulate cortex, which lies in the gyrus above the body of the corpus callosum",
      "D": "The frontal operculum, which overlies the anterior insula in the lateral fissure on the side"
    },
    "answer": "A",
    "explanation": "The subgenual region lies at the front of the callosum, below the genu. The midcingulate region lies above the body and not behind the splenium. The frontal operculum lies on the lateral surface over the anterior insula, far from the callosal sulcus behind the splenium.",
    "id": 96
  },
  {
    "domain": "cortex",
    "chapter": 10,
    "question": "An automated parcellation labels cortex above a clear cingulate sulcus as anterior cingulate, but a paracingulate sulcus is present. What is the best response?",
    "options": {
      "A": "Accept the label because the atlas was built by experts and cannot be wrong",
      "B": "Remove all cingulate labels from the report because tools never handle sulcal variants",
      "C": "Assume the paracingulate sulcus is a sign of disease and request further work-up",
      "D": "Check the label against the individual sulcal pattern and treat the atlas as a prior"
    },
    "answer": "D",
    "explanation": "An atlas is an average and does not know the individual folding, so accepting it without review risks a wrong label. Removing all labels discards useful information that can be corrected with review. The paracingulate sulcus is a common variant and does not imply disease.",
    "id": 97
  },
  {
    "domain": "cortex",
    "chapter": 10,
    "question": "Which pair of regions forms the core of the salience network in most descriptions?",
    "options": {
      "A": "The posterior cingulate cortex and precuneus, active at rest and in autobiographical memory",
      "B": "The intraparietal sulcus and frontal eye field, which direct voluntary spatial attention",
      "C": "The anterior insula and the dorsal anterior cingulate cortex, the hubs of salience",
      "D": "The precentral and postcentral gyri, which form the sensorimotor network for movement"
    },
    "answer": "C",
    "explanation": "The posterior cingulate and precuneus belong to the default mode network. The intraparietal sulcus and frontal eye field belong to the dorsal attention network. The pre- and postcentral gyri form a sensorimotor system and are not the hubs of the network that detects behaviorally relevant events.",
    "id": 98
  },
  {
    "domain": "cortex",
    "chapter": 10,
    "question": "A patient has an infarct in the left posterior insula and adjacent parietal operculum. Which deficit is most plausible?",
    "options": {
      "A": "Loss of central vision in the contralateral visual field with preserved reading ability",
      "B": "Altered contralateral pain and temperature perception, with possible autonomic effects",
      "C": "Dense hemiplegia of the contralateral arm and leg with a positive Babinski sign present",
      "D": "Impaired planning and set shifting without any accompanying change in body sensation"
    },
    "answer": "B",
    "explanation": "Loss of central vision arises from lesions of the visual pathway and cortex. Dense hemiplegia suggests injury to the motor cortex or its descending fibers. Planning and set shifting are functions of dorsolateral prefrontal cortex, not the posterior insula.",
    "id": 99
  },
  {
    "domain": "cortex",
    "chapter": 10,
    "question": "A patient has seizures with throat tightness and perioral tingling, and the temporal lobe looks normal on MRI. Which statement about the insula is most appropriate?",
    "options": {
      "A": "Insular seizures can mimic temporal seizures, so a small insular lesion should be found",
      "B": "Insular lesions never produce seizures because the cortex is too thin to generate them",
      "C": "Throat symptoms always indicate a brainstem lesion and never arise from a cortical focus",
      "D": "Perioral tingling signals occipital cortex involvement and should prompt visual testing"
    },
    "answer": "A",
    "explanation": "Thin cortex can still generate seizures, and insular epilepsy is well described. Throat symptoms can come from perisylvian cortex and do not require a brainstem lesion. Perioral sensation relates to somatosensory and opercular regions, not to the occipital lobe.",
    "id": 100
  },
  {
    "domain": "nuclei",
    "chapter": 11,
    "question": "A 3 tesla T2-weighted image of an 80-year-old man shows dark bilateral globus pallidus and putamen signal. No symptoms accompany it. What is the best interpretation?",
    "options": {
      "A": "Probable manganese toxicity requiring immediate liver testing and chelation before any further imaging review",
      "B": "Evidence of acute hypoxic injury that should be confirmed by restricted diffusion in the same pallidal location",
      "C": "Expected age-related iron accumulation that darkens deep gray nuclei on T2-weighted and susceptibility images",
      "D": "Early Huntington disease, because dark striatum is the typical imaging sign of repeat expansion disease in adults"
    },
    "answer": "C",
    "explanation": "Manganese deposition produces bright signal on T1-weighted images, not dark T2 signal, and it is not expected without an exposure history. Acute hypoxic injury would show restricted diffusion and swelling, and the image gives no such sign. Huntington disease is recognized by caudate atrophy and a squared frontal horn, and the iron signal is a poor marker of it.",
    "id": 101
  },
  {
    "domain": "nuclei",
    "chapter": 11,
    "question": "On an axial slice through the foramen of Monro, which pair of structures does the anterior limb of the internal capsule separate?",
    "options": {
      "A": "The head of the caudate nucleus from the thalamus lying directly behind and medial to it",
      "B": "The head of the caudate nucleus from the lentiform nucleus lying lateral to it",
      "C": "The thalamus from the lentiform nucleus lying lateral to it",
      "D": "The putamen from the insular cortex lying lateral to it"
    },
    "answer": "B",
    "explanation": "The thalamus is separated from the lentiform nucleus by the posterior limb, not the anterior limb, and the thalamus does not touch the caudate head at this level. The putamen and insular cortex are separated by the external capsule, the claustrum and the extreme capsule.",
    "id": 102
  },
  {
    "domain": "nuclei",
    "chapter": 11,
    "question": "A 49-year-old man has abrupt, violent flinging movements of the left arm and leg. MRI shows a small infarct. Where is it most likely located?",
    "options": {
      "A": "Right subthalamic nucleus, where loss of excitatory drive reduces pallidal inhibition of the thalamus",
      "B": "Left substantia nigra, where loss of dopamine slows the opposite limb and causes rest tremor",
      "C": "Right caudate head, where loss of striatal output produces rigidity of the opposite limbs",
      "D": "Left putamen, where interruption of the external capsule produces only mild ipsilateral clumsiness and no ballistic movement"
    },
    "answer": "A",
    "explanation": "Hemiballismus follows a lesion that reduces excitatory subthalamic output, and the lesion lies contralateral to the affected limbs. Nigral loss produces slowing and tremor over a longer course, not violent flinging. A caudate lesion more often produces cognitive and behavioral change or chorea. A putaminal lesion produces contralateral signs and not ipsilateral clumsiness.",
    "id": 103
  },
  {
    "domain": "nuclei",
    "chapter": 11,
    "question": "A researcher compares pallidal susceptibility values measured by quantitative susceptibility mapping at two hospitals and finds a large difference. What is the most reasonable first step?",
    "options": {
      "A": "Conclude that the patients at one hospital have more brain iron and report the difference",
      "B": "Average the two sets of numbers and treat the mean as a universal normal range",
      "C": "Discard quantitative susceptibility mapping because it cannot measure tissue iron at any field strength or in any region",
      "D": "Check acquisition, reconstruction, and reference region differences and harmonize before comparing the measurements"
    },
    "answer": "D",
    "explanation": "Reported values depend on echo time, field strength, reconstruction algorithm and the chosen reference region, so a gap between sites can arise without any biological difference. Averaging unharmonized numbers produces a figure that fits neither site. The method does track iron in a meaningful way, so abandoning it entirely goes too far.",
    "id": 104
  },
  {
    "domain": "nuclei",
    "chapter": 11,
    "question": "A neuromelanin-sensitive T1 image of a patient with parkinsonism shows a small, faint hyperintense area in the nigral region. What does the signal mainly reflect?",
    "options": {
      "A": "Free water within the pars reticulata, which brightens when neurons are lost and edema forms",
      "B": "Myelin density in the cerebral peduncle, which changes with the thickness of the descending pyramidal tract fibers",
      "C": "Neuromelanin bound to iron in dopaminergic neurons of the pars compacta, reduced when those neurons are lost",
      "D": "Calcium deposition in the red nucleus, which produces bright signal on T1-weighted sequences"
    },
    "answer": "C",
    "explanation": "Free water is dark on T1-weighted images, so edema would not create this bright signal, and the reticulata is not the dopaminergic division. The peduncle is myelin rich but is not the source of the nigral signal on this technique. Calcium in the red nucleus is not the basis of the finding and does not explain loss of signal with neuronal death.",
    "id": 105
  },
  {
    "domain": "nuclei",
    "chapter": 11,
    "question": "A reader sees a bright comma-shaped focus in the dorsolateral nigra on a high-resolution susceptibility image of a healthy 55-year-old. What is the most likely identity?",
    "options": {
      "A": "A microbleed in the pars compacta from small vessel disease and prior hypertensive injury",
      "B": "Nigrosome-1, a small region with less iron than the dark nigral tissue around it",
      "C": "The subthalamic nucleus, displaced posteriorly by midbrain atrophy in an older patient",
      "D": "A cell bridge between the caudate and putamen crossing the capsule"
    },
    "answer": "B",
    "explanation": "A microbleed would be dark, not bright, on susceptibility imaging. The subthalamic nucleus lies above the nigra and is dark itself. Cell bridges cross the anterior limb of the capsule, far from the midbrain, so they cannot appear at this level.",
    "id": 106
  },
  {
    "domain": "nuclei",
    "chapter": 11,
    "question": "Which statement about the hyperdirect pathway is most accurate?",
    "options": {
      "A": "Cortical neurons project to the subthalamic nucleus, which excites the pallidal output nuclei and raises thalamic inhibition",
      "B": "Striatal neurons carrying D2 receptors project directly to the thalamus without passing through any pallidal or nigral station",
      "C": "Dopaminergic neurons of the nigra project to the cerebral cortex and bypass the striatum entirely",
      "D": "The globus pallidus externus excites the thalamus directly and thereby speeds up cortical output"
    },
    "answer": "A",
    "explanation": "The route is cortex to subthalamic nucleus to the output nuclei. Striatal D2 neurons project to the external pallidum, not straight to the thalamus. The nigral dopamine projection goes mainly to the striatum. The external pallidum is inhibitory and does not excite the thalamus.",
    "id": 107
  },
  {
    "domain": "nuclei",
    "chapter": 11,
    "question": "An electrode in the posteroventral internal pallidum produces visual flashes when the amplitude is raised. Which neighbor is most likely being stimulated?",
    "options": {
      "A": "The red nucleus, which carries fibers from the cerebellum and modulates arm movement",
      "B": "The anterior commissure, which connects the temporal poles across the midline",
      "C": "The pyramidal tract in the posterior limb, which produces sustained muscle contraction",
      "D": "The optic tract, which lies just below the target"
    },
    "answer": "D",
    "explanation": "The optic tract runs beneath the posteroventral pallidum, and current spread there produces flashes or field disturbance. Spread to the posterior limb of the capsule produces contraction, not vision. The red nucleus is in the midbrain, and the anterior commissure is anterior and inferior, so neither explains a visual symptom.",
    "id": 108
  },
  {
    "domain": "nuclei",
    "chapter": 11,
    "question": "A 38-year-old man has chorea, irritability and a family history of similar illness. Which imaging finding best fits the suspected diagnosis?",
    "options": {
      "A": "Bilateral pallidal T1 hyperintensity in a patient with a history of long-term parenteral nutrition",
      "B": "A dark pallidum with a bright central focus, the eye of the tiger pattern seen in iron disorders",
      "C": "Caudate head atrophy with a squared, widened frontal horn and an increased bicaudate ratio",
      "D": "A hummingbird profile with thin midbrain tegmentum on the sagittal image"
    },
    "answer": "C",
    "explanation": "Pallidal T1 brightness points to manganese deposition and needs an exposure history that this patient lacks. The eye of the tiger pattern belongs to certain iron accumulation disorders, which usually present with dystonia in childhood. A thin midbrain with a hummingbird profile belongs to progressive supranuclear palsy, which presents with falls and gaze palsy and not chorea.",
    "id": 109
  },
  {
    "domain": "nuclei",
    "chapter": 11,
    "question": "An automated tool labels the subthalamic nucleus on a 1 mm isotropic T1 image as a smooth ellipsoid. What is the most appropriate response?",
    "options": {
      "A": "Accept the label, since T1 contrast delineates the nucleus more clearly than T2 or susceptibility images",
      "B": "Treat it as a proposal, review the raw images in three planes, and confirm with iron-sensitive sequences",
      "C": "Use the label to set the final electrode coordinates without any further imaging or confirmation",
      "D": "Reject all automated segmentation permanently, because any software label is considered unusable in surgery"
    },
    "answer": "B",
    "explanation": "T1 contrast is poor for this small nucleus, which is better seen on T2 and susceptibility images, so a smooth T1-based label has little independent support. Final coordinates must rest on verified imaging and physiologic confirmation in the operating room. Permanent rejection of all tools goes too far, since a label can still serve as a starting proposal.",
    "id": 110
  },
  {
    "domain": "nuclei",
    "chapter": 12,
    "question": "A 70-year-old man has drowsiness, vertical gaze palsy and memory loss. MRI shows symmetric bilateral paramedian thalamic and rostral midbrain infarcts. Which vascular explanation is most likely?",
    "options": {
      "A": "Bilateral occlusion of the thalamogeniculate arteries supplying the lateral thalami and geniculate bodies",
      "B": "Occlusion of the anterior choroidal artery supplying the posterior limb of the internal capsule and optic tract",
      "C": "Occlusion of the tuberothalamic arteries arising from both posterior communicating arteries",
      "D": "Occlusion of a single posterior cerebral branch supplying both paramedian thalami and the rostral midbrain"
    },
    "answer": "D",
    "explanation": "The thalamogeniculate branches supply lateral and posterior nuclei and would spare the medial thalami. The anterior choroidal territory involves the capsule and optic tract, not paramedian thalamus. Tuberothalamic infarcts involve the anterior thalamus and do not extend into the rostral midbrain.",
    "id": 111
  },
  {
    "domain": "nuclei",
    "chapter": 12,
    "question": "On a coronal image, the lateral geniculate body is best identified as which structure?",
    "options": {
      "A": "A bulge on the superior surface of the thalamus beneath the fornix and the lateral ventricle",
      "B": "A midline mass on the third ventricle floor, behind the infundibulum and in front of the midbrain",
      "C": "A small arch of gray matter beneath the posterior thalamus, lateral to the medial geniculate body",
      "D": "A rounded mass at the lateral edge of the quadrigeminal plate beside the pineal gland"
    },
    "answer": "C",
    "explanation": "A bulge beneath the fornix describes the anterior thalamic region. A midline mass behind the infundibulum describes the mammillary bodies. The pineal region is midline and posterior, and the medial geniculate body, not the lateral, lies nearer the colliculus.",
    "id": 112
  },
  {
    "domain": "nuclei",
    "chapter": 12,
    "question": "A 38-year-old man with chronic alcohol use presents with confusion, ataxia and ophthalmoplegia. Which MRI pattern is most characteristic of acute Wernicke encephalopathy?",
    "options": {
      "A": "Bilateral hippocampal atrophy with ventricular enlargement and otherwise normal diencephalic structures on follow-up imaging",
      "B": "Symmetric T2 and FLAIR hyperintensity in the mammillary bodies, medial thalami and periaqueductal gray",
      "C": "Bilateral cortical laminar necrosis with gyral T1 hyperintensity appearing on follow-up after global hypoperfusion",
      "D": "Isolated dentate nucleus hyperintensity with cerebellar vermis atrophy and a normal brainstem and thalamus"
    },
    "answer": "B",
    "explanation": "Hippocampal atrophy with normal diencephalic structures does not match the acute signal change of thiamine deficiency. Cortical laminar necrosis follows global hypoperfusion or hypoxia. Isolated dentate involvement fits other metabolic and toxic conditions and not the classic periventricular diencephalic distribution.",
    "id": 113
  },
  {
    "domain": "nuclei",
    "chapter": 12,
    "question": "A radiology report states that a thalamic segmentation tool found a reduced mediodorsal nucleus volume on a routine T1 volume. What is the best interpretation?",
    "options": {
      "A": "An atlas-based estimate that depends on input contrast, registration and the atlas used",
      "B": "A direct measurement of cell loss in the nucleus, made on the patient's own routine image",
      "C": "Proof of prefrontal cortex disease because the two structures are connected",
      "D": "A confirmation that the tool is reliable, since the nucleus is large and well defined on T1"
    },
    "answer": "A",
    "explanation": "Routine T1 contrast does not show the nucleus boundary, so the label arises from registration of an atlas and not from direct measurement of cells. Connectivity does not make one structure's volume a test of the other. The nucleus is not clearly separated from neighbors on this contrast, so reliability cannot be assumed from its size.",
    "id": 114
  },
  {
    "domain": "nuclei",
    "chapter": 12,
    "question": "A white-matter-nulled T1 sequence is used before tremor surgery. What is the main reason it helps?",
    "options": {
      "A": "It makes iron-rich nuclei dark by accentuating susceptibility effects from ferritin deposits",
      "B": "It adds a contrast agent effect that outlines thalamic nuclei through breakdown of the barrier",
      "C": "It measures diffusion directions and shows the cerebellar outflow fibers directly",
      "D": "It sets white matter signal near zero, so small differences within gray matter become visible"
    },
    "answer": "D",
    "explanation": "Iron sensitivity belongs to gradient-echo and susceptibility sequences. Contrast agent effects do not outline normal thalamic nuclei. Diffusion tractography is a different acquisition and does not come from a nulled T1 image.",
    "id": 115
  },
  {
    "domain": "nuclei",
    "chapter": 12,
    "question": "Which nucleus of the thalamus receives the dentatorubrothalamic tract and is a common target for tremor treatment?",
    "options": {
      "A": "The ventral posterolateral nucleus, which relays touch and position from the opposite body",
      "B": "The anterior nucleus, which receives the mammillothalamic tract from the mammillary bodies",
      "C": "The ventral intermediate nucleus, which projects to motor cortex",
      "D": "The pulvinar, which connects with parietal and temporal association cortex"
    },
    "answer": "C",
    "explanation": "The ventral posterolateral nucleus is a sensory relay and lies behind the target. The anterior nucleus belongs to the memory circuit. The pulvinar serves visual attention and association functions and is not a tremor target.",
    "id": 116
  },
  {
    "domain": "nuclei",
    "chapter": 12,
    "question": "A 12-year-old boy has gelastic seizures and early puberty. MRI shows a nonenhancing mass attached to the tuber cinereum between the mammillary bodies and the infundibulum. What is the likely diagnosis?",
    "options": {
      "A": "A craniopharyngioma with calcification and cystic suprasellar extension",
      "B": "A hypothalamic hamartoma, a nonneoplastic mass of neuronal tissue",
      "C": "A pineal germinoma with obstruction of the cerebral aqueduct",
      "D": "A Rathke cleft cyst in the sella extending above the diaphragma"
    },
    "answer": "B",
    "explanation": "A craniopharyngioma enhances, is usually cystic and calcified and lies above the sella. A germinoma would sit at the pineal region and cause hydrocephalus and gaze palsy. A Rathke cleft cyst lies in the sella and would not account for seizures with this signal.",
    "id": 117
  },
  {
    "domain": "nuclei",
    "chapter": 12,
    "question": "A patient has progressive loss of upward gaze and pupils that constrict poorly to light but better to near targets. Where is the most likely lesion?",
    "options": {
      "A": "The posterior commissure region, from a pineal region mass or hydrocephalus",
      "B": "The lateral geniculate body, with loss of input from the optic tract and a visual field defect",
      "C": "The mammillary bodies, with loss of fornix output and impaired formation of new memory",
      "D": "The ventral posterolateral nucleus, with loss of contralateral touch and position sensation"
    },
    "answer": "A",
    "explanation": "Lateral geniculate damage produces a visual field defect rather than a gaze palsy. Mammillary body loss is associated with memory impairment. Ventral posterolateral damage causes sensory loss, with no effect on gaze or the light reflex.",
    "id": 118
  },
  {
    "domain": "nuclei",
    "chapter": 12,
    "question": "Which statement about the pineal gland and its neighbors on MRI is most accurate?",
    "options": {
      "A": "Any calcification in an adult indicates a pineal tumor and requires immediate biopsy of the gland",
      "B": "The gland lies on the anterior wall of the third ventricle above the optic chiasm",
      "C": "It is the main structure that produces vasopressin for release from the pituitary",
      "D": "A small cyst with thin smooth walls and no hydrocephalus is a common incidental finding"
    },
    "answer": "D",
    "explanation": "Calcification increases with age and is usually physiologic. The gland sits at the posterior end of the third ventricle, not the anterior wall. Vasopressin is made by hypothalamic nuclei, specifically the supraoptic and paraventricular groups.",
    "id": 119
  },
  {
    "domain": "nuclei",
    "chapter": 12,
    "question": "A thalamic parcellation based on tractography labels voxels \"motor thalamus.\" What does the label mean?",
    "options": {
      "A": "A histologic nucleus confirmed by cell staining in the patient",
      "B": "A functional area proven by task activation in the same session",
      "C": "Voxels that have the strongest estimated connection to motor cortex in that model",
      "D": "The ventral intermediate nucleus, with the same boundaries as a stereotactic atlas"
    },
    "answer": "C",
    "explanation": "The label is model-derived and does not come from staining of the patient's tissue. It was not tested by task activation. It also need not match the boundaries of any named nucleus in a stereotactic atlas.",
    "id": 120
  },
  {
    "domain": "nuclei",
    "chapter": 13,
    "question": "On a high-resolution coronal T2-weighted image of the hippocampus, a thin dark line separates the cornu ammonis from the dentate gyrus. What does it represent?",
    "options": {
      "A": "The stratum lacunosum-moleculare, the vestigial sulcus region rich in myelinated fibers and vessels",
      "B": "The alveus, which carries hippocampal output fibers along the ceiling and medial wall of the temporal horn",
      "C": "The collateral sulcus, which marks the border between the parahippocampal gyrus and the fusiform gyrus below",
      "D": "The choroid fissure, where the choroid plexus enters the temporal horn near the fimbria"
    },
    "answer": "A",
    "explanation": "The alveus lies on the ventricular surface and is not between the two interlocking layers. The collateral sulcus lies outside the hippocampus, beneath the parahippocampal gyrus. The choroid fissure lies at the upper medial edge near the fimbria and contains choroid plexus.",
    "id": 121
  },
  {
    "domain": "nuclei",
    "chapter": 13,
    "question": "A radiologist sees several small fluid-signal cavities along the hippocampal sulcus on both sides, with no enhancement or surrounding FLAIR signal. What is the best interpretation?",
    "options": {
      "A": "Cystic neoplasm that requires resection even without any mass effect or enhancement",
      "B": "Evidence of neurocysticercosis, because multiple cystic spaces appear in the temporal lobes of affected patients",
      "C": "Cystic necrosis from prior hypoxic injury, which always causes volume loss",
      "D": "Hippocampal sulcus remnants, a common normal variant that follows cerebrospinal fluid signal"
    },
    "answer": "D",
    "explanation": "A neoplasm would be expected to enhance or grow, and these cavities do neither. Neurocysticercosis usually shows a scolex, enhancement or edema around a cyst, which are absent. Hypoxic injury produces signal change and atrophy, not isolated small cavities along a developmental line.",
    "id": 122
  },
  {
    "domain": "nuclei",
    "chapter": 13,
    "question": "Which structure forms the first stop for entorhinal cortex input entering the hippocampus through the perforant path?",
    "options": {
      "A": "The subiculum, which collects hippocampal output and sends it back toward the entorhinal cortex",
      "B": "The fimbria, which collects axons from the alveus and carries them toward the fornix",
      "C": "The dentate gyrus, together with CA3, reached through the perforant path",
      "D": "The mammillary body, which receives fornix fibers and relays them to the anterior thalamus"
    },
    "answer": "C",
    "explanation": "The subiculum is an output region of the loop, not the first target. The fimbria is an efferent bundle that carries fibers away from the hippocampus. The mammillary body is a downstream station of the Papez circuit and not a target of the perforant path.",
    "id": 123
  },
  {
    "domain": "nuclei",
    "chapter": 13,
    "question": "A 52-year-old man has severe thiamine deficiency and cannot form new memories. Which pair of structures is most likely to show volume loss on follow-up MRI?",
    "options": {
      "A": "The hippocampal tail and the splenium of the corpus callosum, both lying behind the thalamus",
      "B": "The mammillary bodies and medial thalami, with thinning of the mammillothalamic tract",
      "C": "The amygdala and the uncus, both lying in the anterior medial temporal lobe",
      "D": "The septal nuclei and the anterior commissure, both lying below the rostrum of the corpus callosum"
    },
    "answer": "B",
    "explanation": "The splenium and hippocampal tail are not the main sites of thiamine injury. The amygdala and uncus are lateral to the usual diencephalic pattern. The septal nuclei and anterior commissure do not typically show the signal and atrophy of this disorder.",
    "id": 124
  },
  {
    "domain": "nuclei",
    "chapter": 13,
    "question": "What is the best anatomic reference for the boundary between the hippocampal head and the amygdala on a coronal image?",
    "options": {
      "A": "The alveus and the uncal recess of the temporal horn",
      "B": "The collateral sulcus and the fusiform gyrus, which lie beneath the parahippocampal gyrus",
      "C": "The fornix crus and the splenium, which lie behind the thalamus near the tail",
      "D": "The anterior commissure and the optic chiasm, which are midline structures far from the lateral boundary"
    },
    "answer": "A",
    "explanation": "The collateral sulcus lies inferolaterally and does not separate the two. The fornix crus and splenium belong to the posterior hippocampus. The anterior commissure and chiasm are midline structures that are far from the lateral boundary.",
    "id": 125
  },
  {
    "domain": "nuclei",
    "chapter": 13,
    "question": "A tilted coronal T2 image shows the left hippocampus smaller than the right. What is the best next step before concluding that atrophy is present?",
    "options": {
      "A": "Report left hippocampal atrophy because size asymmetry is a reliable sign on any plane of section",
      "B": "Order a lumbar puncture, since asymmetric hippocampi often indicate infection",
      "C": "Compare the amygdala volumes and assume the hippocampus follows the same trend",
      "D": "Reformat both sides perpendicular to the long axis, then compare size, signal and architecture"
    },
    "answer": "D",
    "explanation": "Size on a tilted plane is unreliable because oblique cuts distort the oval shape. A lumbar puncture does not clarify an imaging artifact. The amygdala is a different structure, and its volume does not stand in for the hippocampus.",
    "id": 126
  },
  {
    "domain": "nuclei",
    "chapter": 13,
    "question": "A 58-year-old man has a sudden episode of anterograde amnesia lasting several hours. Which MRI finding, if present one to two days later, best supports transient global amnesia?",
    "options": {
      "A": "Bilateral symmetric mammillary body enhancement with thalamic T2 hyperintensity",
      "B": "Diffuse cortical ribboning with basal ganglia restricted diffusion",
      "C": "A small punctate diffusion-restricting focus in the lateral hippocampal body",
      "D": "A large wedge-shaped infarct of the posterior cerebral artery territory"
    },
    "answer": "C",
    "explanation": "Mammillary enhancement fits thiamine deficiency. Cortical ribboning with deep gray restricted diffusion suggests prion disease. A large posterior cerebral infarct causes visual field defects and a persistent deficit, which differs from a short transient amnesia.",
    "id": 127
  },
  {
    "domain": "nuclei",
    "chapter": 13,
    "question": "Which sequence of structures correctly continues the Papez circuit after the hippocampal formation?",
    "options": {
      "A": "Fornix, anterior commissure, amygdala, hypothalamus, then cingulate gyrus and back to the entorhinal cortex",
      "B": "Fornix, mammillary body, mammillothalamic tract, anterior thalamus, then cingulate gyrus",
      "C": "Stria terminalis, septal nuclei, mediodorsal thalamus, then orbitofrontal cortex",
      "D": "Perforant path, dentate gyrus, subiculum, then cerebellar cortex"
    },
    "answer": "B",
    "explanation": "The anterior commissure and amygdala belong to other limbic connections. The stria terminalis route leads to septal and hypothalamic targets in a different circuit. The perforant path and dentate gyrus describe intrinsic hippocampal flow, with no cerebellar step.",
    "id": 128
  },
  {
    "domain": "nuclei",
    "chapter": 13,
    "question": "A report from automated subfield segmentation lists a CA3 volume loss of 14 percent compared with a reference group. What should the reader do first?",
    "options": {
      "A": "Check the segmentation protocol, resolution and reference sample before interpreting the number",
      "B": "Accept the number as proof of selective CA3 neuron loss in this patient and report it as final",
      "C": "Add the percentage to the CA1 value to calculate a total hippocampal loss",
      "D": "Ignore the finding because subfield volumes are never measured on MRI"
    },
    "answer": "A",
    "explanation": "A subfield volume is an estimate that depends on boundary definitions and image resolution, so the number cannot prove selective neuron loss. Adding subfield percentages does not give a valid total, since each uses a different base volume. Subfield estimates do exist and are used in research, so ignoring them entirely is also unsound.",
    "id": 129
  },
  {
    "domain": "nuclei",
    "chapter": 13,
    "question": "A newborn's MRI shows a fluid-filled space between the leaflets of the septum pellucidum and no other abnormality. What is the best interpretation?",
    "options": {
      "A": "Obstructive hydrocephalus requiring shunting because the frontal horns are separated",
      "B": "Septo-optic dysplasia, since the septum pellucidum is abnormal in shape",
      "C": "Holoprosencephaly, a failure of the forebrain to divide",
      "D": "Cavum septum pellucidum, a common variant that is usually asymptomatic"
    },
    "answer": "D",
    "explanation": "A cavum does not obstruct cerebrospinal fluid flow. Septo-optic dysplasia involves absence or deficiency of the septum with optic nerve hypoplasia, which is not the case here. Holoprosencephaly shows a fused forebrain and an absent septum.",
    "id": 130
  },
  {
    "domain": "nuclei",
    "chapter": 14,
    "question": "A 62-year-old man has double vision on left gaze. The right eye fails to adduct, and the left eye shows nystagmus on abduction, with convergence preserved. Which structure is most likely involved?",
    "options": {
      "A": "The left abducens nucleus at the facial colliculus, in the lower pons beneath the fourth ventricle",
      "B": "The right medial longitudinal fasciculus, between the abducens and oculomotor nuclei",
      "C": "The right oculomotor nerve at the interpeduncular fossa, in the midbrain",
      "D": "The left trochlear nerve, as it crosses in the superior medullary velum"
    },
    "answer": "B",
    "explanation": "An abducens nucleus lesion causes a gaze palsy to the side of the lesion, with both eyes affected. A third nerve lesion causes ptosis, a dilated pupil and an eye deviated down and out. A trochlear lesion causes vertical diplopia with an eye that cannot look down and in.",
    "id": 131
  },
  {
    "domain": "nuclei",
    "chapter": 14,
    "question": "Which cranial nerve exits the brainstem on its dorsal surface?",
    "options": {
      "A": "The trochlear nerve, which crosses in the superior medullary velum below the inferior colliculus",
      "B": "The abducens nerve, which leaves anteriorly at the pontomedullary junction near the pyramid on each side",
      "C": "The hypoglossal nerve, which leaves anteriorly in the preolivary sulcus between pyramid and olive",
      "D": "The glossopharyngeal nerve, which leaves laterally in the retro-olivary sulcus behind the olive"
    },
    "answer": "A",
    "explanation": "The abducens nerve exits anteriorly at the pontomedullary junction. The hypoglossal rootlets leave the medulla in front of the olive. The glossopharyngeal nerve exits behind the olive on the lateral surface.",
    "id": 132
  },
  {
    "domain": "nuclei",
    "chapter": 14,
    "question": "A 54-year-old woman has a dilated right pupil, ptosis and a down-and-out eye, with a severe headache. Which cisternal relationship explains the cause to be excluded first?",
    "options": {
      "A": "The abducens nerve climbing the clivus beside the basilar artery toward the cavernous sinus",
      "B": "The trigeminal root crossing the petrous ridge to reach Meckel cave",
      "C": "The facial nerve running with the vestibulocochlear nerve to the meatus",
      "D": "The oculomotor nerve passing close to the posterior communicating artery"
    },
    "answer": "D",
    "explanation": "The abducens nerve is not the cause of a pupil-involving third nerve picture. The trigeminal root carries facial sensation and mastication and does not move the eye. The facial and vestibulocochlear nerves lie at the cerebellopontine angle, far from the oculomotor nerve.",
    "id": 133
  },
  {
    "domain": "nuclei",
    "chapter": 14,
    "question": "A thin-slice heavily T2-weighted image shows a vessel touching the trigeminal root. What additional information makes it more likely to explain trigeminal neuralgia?",
    "options": {
      "A": "The vessel is a vein that crosses the cistern far from the root entry zone",
      "B": "The root is normal in caliber with no change in position, and the vessel lies distant from it",
      "C": "An artery contacts the root near the root entry zone with indentation or displacement",
      "D": "The vessel contacts the distal root near Meckel cave without any deformation"
    },
    "answer": "C",
    "explanation": "A vein far from the entry zone is less likely to matter. A normal root with a distant vessel gives no mechanism for symptoms. Contact near Meckel cave without deformation is common in people with no pain.",
    "id": 134
  },
  {
    "domain": "nuclei",
    "chapter": 14,
    "question": "Which statement about the locus coeruleus is most accurate?",
    "options": {
      "A": "It is a dopaminergic nucleus in the midbrain that is the main source of striatal input",
      "B": "It is a noradrenergic nucleus of the upper pons whose neuromelanin appears on specialized T1 sequences",
      "C": "It is a cholinergic nucleus of the pons that controls conjugate horizontal gaze and eye position in general",
      "D": "It is a serotonergic column along the midline that is clearly visible on standard T2 images"
    },
    "answer": "B",
    "explanation": "The dopaminergic striatal input arises from the substantia nigra. Conjugate horizontal gaze depends on the abducens nucleus and paramedian pontine reticular formation. The serotonergic raphe nuclei are not visible on standard images.",
    "id": 135
  },
  {
    "domain": "nuclei",
    "chapter": 14,
    "question": "A 63-year-old man has right facial pain and temperature loss, left body pain and temperature loss, hoarseness and Horner syndrome. Which level and side is most likely?",
    "options": {
      "A": "Right lateral medulla, with the lesion on the same side as the facial findings",
      "B": "Left lateral medulla, with the lesion on the same side as the body findings",
      "C": "Right ventral pons, involving the corticospinal tract and abducens and facial fibers",
      "D": "Left cerebral peduncle, involving the oculomotor fascicle and corticospinal fibers"
    },
    "answer": "A",
    "explanation": "A left lateral medullary lesion would give left facial and right body findings. A ventral pontine lesion would cause motor findings and cranial nerve palsies of the sixth and seventh nerves, with no hoarseness or Horner syndrome. A peduncle lesion would cause a third nerve palsy and contralateral weakness.",
    "id": 136
  },
  {
    "domain": "nuclei",
    "chapter": 14,
    "question": "On the floor of the fourth ventricle, the sulcus limitans separates which two groups of nuclei?",
    "options": {
      "A": "Cerebellar nuclei laterally and vestibular nuclei medially, in the roof of the fourth ventricle",
      "B": "Sensory nuclei medially and motor nuclei laterally, reversing the embryonic arrangement of the columns",
      "C": "Visceral nuclei medially and somatic nuclei laterally, grouped by their embryologic germ layer of origin",
      "D": "Motor nuclei medially and sensory nuclei laterally, preserving the embryonic arrangement of the columns"
    },
    "answer": "D",
    "explanation": "The cerebellar nuclei do not lie in the floor of the ventricle. Reversing the motor and sensory groups gives the wrong arrangement, because the embryonic arrangement is preserved. The groups are functionally organized, and the visceral and somatic nuclei both fall within the motor column.",
    "id": 137
  },
  {
    "domain": "nuclei",
    "chapter": 14,
    "question": "A 70-year-old man has right weakness and a left oculomotor palsy with a dilated pupil. A lesion in which location best explains the picture?",
    "options": {
      "A": "The right lateral medulla, near the nucleus ambiguus and the olive",
      "B": "The left basis pontis, involving the abducens and facial fibers",
      "C": "The left midbrain, involving the cerebral peduncle and oculomotor fascicle",
      "D": "The right cerebellopontine angle, involving the facial and vestibulocochlear nerves"
    },
    "answer": "C",
    "explanation": "A lateral medullary lesion produces sensory and bulbar findings with no third nerve palsy. A basis pontis lesion produces sixth and seventh nerve signs. A cerebellopontine angle lesion produces hearing loss and facial weakness.",
    "id": 138
  },
  {
    "domain": "nuclei",
    "chapter": 14,
    "question": "A radiologist wants to show a cranial nerve in the prepontine cistern. Which technique is most appropriate?",
    "options": {
      "A": "Conventional T1-weighted spin-echo imaging with thick slices and no fluid contrast",
      "B": "A three-dimensional heavily T2-weighted thin-slice sequence reformatted along the nerve",
      "C": "Gradient-echo susceptibility imaging at a long echo time to show iron and blood products",
      "D": "A single-shot diffusion-weighted echo-planar sequence with a high b value"
    },
    "answer": "B",
    "explanation": "Thick T1 images lack fluid contrast and detail. Susceptibility sequences show iron and blood, not a thin nerve in fluid. Diffusion echo-planar images are distorted near the skull base and too coarse for thin nerves.",
    "id": 139
  },
  {
    "domain": "nuclei",
    "chapter": 14,
    "question": "An early diffusion-weighted MRI is normal in a patient with a classic lateral medullary syndrome. What is the best response?",
    "options": {
      "A": "Keep the diagnosis open, repeat thin-slice imaging and review the vertebral artery",
      "B": "Conclude that infarct is excluded and look for a nonvascular explanation",
      "C": "Attribute the findings to a functional disorder because imaging is normal",
      "D": "Stop further workup since early diffusion is highly sensitive in the medulla"
    },
    "answer": "A",
    "explanation": "Small medullary infarcts are often missed on early diffusion, so a normal result does not exclude infarct. A functional explanation is not supported when a clear anatomic syndrome is present. Sensitivity of diffusion in the medulla is limited by size and artifact.",
    "id": 140
  },
  {
    "domain": "nuclei",
    "chapter": 15,
    "question": "On a midsagittal image, which fissure separates the anterior lobe of the cerebellum from the posterior lobe?",
    "options": {
      "A": "The posterolateral fissure, which separates the flocculonodular lobe from the posterior lobe on the inferior surface",
      "B": "The horizontal fissure, which circles the lateral margin of the hemisphere",
      "C": "The primary fissure, which is the deep notch on the superior vermis",
      "D": "The prepyramidal fissure, which lies in front of the pyramis on the inferior vermis"
    },
    "answer": "C",
    "explanation": "The posterolateral fissure marks the border with the flocculonodular lobe. The horizontal fissure divides the superior and inferior surfaces of the posterior lobe in the hemispheres. The prepyramidal fissure lies behind the tuber and does not divide the anterior from the posterior lobe.",
    "id": 141
  },
  {
    "domain": "nuclei",
    "chapter": 15,
    "question": "A right cerebellar hemisphere infarct is most likely to cause which finding?",
    "options": {
      "A": "Left-sided limb ataxia, because the pathways to the limbs cross at the pyramids",
      "B": "Right-sided limb ataxia, because the cerebellar pathways cross twice and act on the same side",
      "C": "Left-sided hemiparesis, because the cerebellar cortex contains the main descending motor tract to the spinal cord",
      "D": "Bilateral ataxia, because each hemisphere always controls both sides equally"
    },
    "answer": "B",
    "explanation": "The crossing at the pyramids belongs to the corticospinal tract, not to cerebellar output. The cerebellum does not contain the descending motor tract and does not by itself cause weakness. Each hemisphere mainly controls the same side of the body, so bilateral ataxia is not the expected result of a unilateral lesion.",
    "id": 142
  },
  {
    "domain": "nuclei",
    "chapter": 15,
    "question": "Which pairing of cerebellar zone and deep nucleus is correct?",
    "options": {
      "A": "The vermis projects mainly to the fastigial nucleus",
      "B": "The lateral hemisphere projects mainly to the fastigial nucleus",
      "C": "The paravermis projects mainly to the dentate nucleus",
      "D": "The flocculonodular lobe projects mainly to the emboliform nucleus"
    },
    "answer": "A",
    "explanation": "The lateral hemisphere projects mainly to the dentate nucleus, not the fastigial. The paravermis projects to the interposed nuclei, not the dentate. The flocculonodular lobe projects chiefly to the vestibular nuclei and the fastigial nucleus, not to the emboliform nucleus.",
    "id": 143
  },
  {
    "domain": "nuclei",
    "chapter": 15,
    "question": "A 45-year-old man has bilateral dentate nucleus T1 hyperintensity on an unenhanced MRI after many contrast examinations. No neurological signs are present. What is the best interpretation?",
    "options": {
      "A": "Acute toxic encephalopathy that requires stopping all medication at once",
      "B": "Wilson disease, because the dentate nucleus is the main site of copper deposition in the brain",
      "C": "Normal iron deposition that increases with age and has no relation to prior contrast administration or dose",
      "D": "A pattern described after repeated gadolinium exposure, interpreted with the contrast history"
    },
    "answer": "D",
    "explanation": "Acute toxic encephalopathy would more often show T2 and FLAIR hyperintensity and a clinical syndrome. Wilson disease affects the basal ganglia and thalami, and diagnosis requires other findings. Iron deposition shortens T2 and appears dark on T2-weighted images, so it does not produce T1 hyperintensity.",
    "id": 144
  },
  {
    "domain": "nuclei",
    "chapter": 15,
    "question": "Which statement about the functional topography of the cerebellum is most accurate?",
    "options": {
      "A": "Only the anterior lobe has functional importance, and the posterior hemispheres are purely motor",
      "B": "The flocculus controls speech and language, and the vermis controls all cognition",
      "C": "Lobule VI, crus I and crus II take part in language, attention and executive networks",
      "D": "The cerebellum has a single motor map in the posterior lobe and nothing else"
    },
    "answer": "C",
    "explanation": "The posterior hemispheres have well-documented nonmotor roles. The flocculus is a vestibular structure, and cognition is not limited to the vermis. The cerebellum has two motor maps, one in the anterior lobe and one in lobule VIII.",
    "id": 145
  },
  {
    "domain": "nuclei",
    "chapter": 15,
    "question": "A child has a small vermis with thickened, elongated superior cerebellar peduncles giving a molar tooth appearance. What is the likely diagnosis?",
    "options": {
      "A": "Dandy-Walker malformation, with a greatly expanded posterior fossa and cystic fourth ventricle",
      "B": "Joubert syndrome or a related disorder with vermian hypoplasia",
      "C": "Chiari II malformation, with a small posterior fossa and a beaked tectum",
      "D": "Normal variant seen in early childhood and without clinical significance"
    },
    "answer": "B",
    "explanation": "Dandy-Walker malformation shows a rotated hypoplastic vermis, a cystic fourth ventricle and an enlarged fossa, with no molar tooth sign. Chiari II shows a small posterior fossa and other signs in association with myelomeningocele. The molar tooth appearance is not a normal variant.",
    "id": 146
  },
  {
    "domain": "nuclei",
    "chapter": 15,
    "question": "A 29-year-old has a Chiari I appearance with tonsils 6 mm below the foramen magnum and no symptoms. What is the best statement in the report?",
    "options": {
      "A": "Report the measurement and tonsil shape, and note that significance depends on symptoms and crowding",
      "B": "State that surgery is required because the descent exceeds 5 mm below the foramen magnum",
      "C": "State that the finding is normal because many healthy tonsils lie below the foramen magnum",
      "D": "Recommend repeated imaging every month until the tonsils return to normal position"
    },
    "answer": "A",
    "explanation": "A measurement alone does not determine surgical need, and many patients with descent of that size have no symptoms. Tonsils lying below the foramen magnum by this amount are not simply normal. Monthly imaging has no basis, since the tonsils do not usually return to normal.",
    "id": 147
  },
  {
    "domain": "nuclei",
    "chapter": 15,
    "question": "A patient has vertigo, nausea, a gait that veers to the left and a small diffusion abnormality in the left inferior cerebellum. Which artery is most likely involved?",
    "options": {
      "A": "The superior cerebellar artery, which supplies the superior surface of the hemisphere and the vermis",
      "B": "The anterior inferior cerebellar artery, which supplies the flocculus and inner ear",
      "C": "The posterior cerebral artery, which supplies the occipital lobe and thalamus",
      "D": "The posterior inferior cerebellar artery, which supplies the inferior vermis and tonsil"
    },
    "answer": "D",
    "explanation": "The superior cerebellar artery supplies the superior surface and would spare the inferior portion. The anterior inferior cerebellar artery supplies the anterior inferior hemisphere and typically also causes hearing loss and facial weakness. The posterior cerebral artery supplies supratentorial structures.",
    "id": 148
  },
  {
    "domain": "nuclei",
    "chapter": 15,
    "question": "An axial MRI shows a deep fissure circling the lateral margin of the cerebellar hemisphere, dividing the superior and inferior surfaces. Which fissure is it?",
    "options": {
      "A": "The primary fissure, which separates the anterior and posterior lobes on the superior surface of the vermis",
      "B": "The posterolateral fissure, which separates the flocculonodular lobe from the posterior lobe",
      "C": "The horizontal fissure, which separates the superior and inferior surfaces of the posterior lobe",
      "D": "The prepyramidal fissure, which lies behind the tuber on the inferior vermis"
    },
    "answer": "C",
    "explanation": "The fissure in the stem circles the lateral margin of the hemisphere and does not lie on the vermis, which excludes the primary and prepyramidal fissures. The posterolateral fissure lies on the inferior surface beside the fourth ventricle and does not divide the superior from the inferior surface.",
    "id": 149
  },
  {
    "domain": "nuclei",
    "chapter": 15,
    "question": "A 52-year-old man who drinks heavily has gait ataxia with relatively normal arm coordination. Which pattern on MRI is most typical?",
    "options": {
      "A": "Diffuse atrophy of both hemispheres with a pontine cross sign and brainstem change",
      "B": "Atrophy of the anterior and superior vermis with widened folial spaces",
      "C": "Isolated enlargement of the fourth ventricle with a normal vermis and normal hemispheres",
      "D": "Bilateral dentate T2 hyperintensity with restricted diffusion in the cerebellar white matter"
    },
    "answer": "B",
    "explanation": "Diffuse hemispheric atrophy with a pontine cross sign suggests multiple system atrophy of the cerebellar type. An enlarged fourth ventricle with a normal vermis does not explain truncal ataxia. Dentate T2 hyperintensity with restricted diffusion fits toxic injury, such as metronidazole, and not the chronic alcohol pattern.",
    "id": 150
  },
  {
    "domain": "connections",
    "chapter": 16,
    "question": "A patient has a small infarct between the thalamus and the lentiform nucleus, posterior to the genu. Which structure is most plausibly involved?",
    "options": {
      "A": "The anterior limb with its prefrontal thalamic connections and frontopontine fibers",
      "B": "The retrolenticular part carrying the visual pathway to the occipital pole",
      "C": "The sublenticular segment carrying only the auditory pathway to the temporal lobe",
      "D": "The posterior limb with corticospinal fibers and the superior thalamic radiation"
    },
    "answer": "D",
    "explanation": "The white matter between the thalamus and the lentiform nucleus is the posterior limb. The anterior limb lies between the caudate head and the lentiform nucleus. The retrolenticular and sublenticular parts lie behind and beneath the lentiform nucleus, so a lesion in the stated position does not fit either.",
    "id": 151
  },
  {
    "domain": "connections",
    "chapter": 16,
    "question": "A trainee labels a blue band in the capsule on a color map as the corticospinal tract. Which comment is best?",
    "options": {
      "A": "Blue always marks the corticospinal tract, so the label is correct without review",
      "B": "Blue marks the right to left direction, so the band is a callosal bundle",
      "C": "Blue shows only a superior to inferior direction that several capsular tracts share",
      "D": "Blue indicates the fibers are damaged, because healthy tracts appear red on these maps"
    },
    "answer": "C",
    "explanation": "Color in direction-encoded maps shows only the local principal direction. The thalamic radiations also run mostly superior to inferior here, so the color does not select one tract. Right to left direction is usually shown in red, and color does not indicate health.",
    "id": 152
  },
  {
    "domain": "connections",
    "chapter": 16,
    "question": "Which statement about Meyer loop is most accurate?",
    "options": {
      "A": "It carries lower visual field information in fibers running straight back beside the occipital horn",
      "B": "It carries upper visual field information in fibers that sweep forward over the temporal horn",
      "C": "It joins the two lateral geniculate bodies across the midline behind the pituitary stalk",
      "D": "It is the bundle that links the hippocampus with the mammillary bodies"
    },
    "answer": "B",
    "explanation": "The loop carries fibers from the lower retinal quadrant, which represent the upper visual field, anteriorly around the temporal horn. The more direct fibers to the occipital lobe carry the lower field. The chiasm, not the loop, joins visual pathways across the midline, and the hippocampal connection to the mammillary bodies is the fornix.",
    "id": 153
  },
  {
    "domain": "connections",
    "chapter": 16,
    "question": "A man has a stable chronic infarct in the left corona radiata. Four months later a thin T2 hyperintensity and mild atrophy appear in the left cerebral peduncle. What is the best interpretation?",
    "options": {
      "A": "Secondary degeneration of descending fibers along the tract",
      "B": "A new brainstem infarct that needs urgent thrombolysis for the left side",
      "C": "Radiation necrosis in the midbrain from an unrelated and unmentioned cause",
      "D": "A congenital peduncular cyst that has only now become visible"
    },
    "answer": "A",
    "explanation": "Interrupted corticospinal fibers degenerate downstream, and the peduncle on the same side is the expected place to see it as T2 change and later volume loss. A new infarct would show acute restricted diffusion and a typical vascular distribution. Nothing in the history suggests radiation or a congenital cyst.",
    "id": 154
  },
  {
    "domain": "connections",
    "chapter": 16,
    "question": "A patient has hemiparesis, hemisensory loss, and homonymous hemianopia after a stroke. Which artery is most classically implicated?",
    "options": {
      "A": "The recurrent artery of Heubner supplying the inferior anterior limb and caudate head",
      "B": "The lenticulostriate perforators alone, supplying the upper posterior limb and genu",
      "C": "The posterior inferior cerebellar artery, supplying the dorsolateral medulla and cerebellum",
      "D": "The anterior choroidal artery, a branch of the internal carotid artery"
    },
    "answer": "D",
    "explanation": "The anterior choroidal artery supplies the lower posterior limb, retrolenticular fibers, and the optic tract and radiation, so it classically produces the triad. Heubner artery mainly supplies the inferior anterior limb and caudate head. Lenticulostriate lesions typically give pure motor or sensorimotor syndromes without a field defect. The cerebellar artery supplies the posterolateral medulla and cerebellum.",
    "id": 155
  },
  {
    "domain": "connections",
    "chapter": 16,
    "question": "A tumor resection through the anterior temporal lobe leaves the patient unable to see in the upper part of the contralateral visual field. Which pathway was most likely interrupted?",
    "options": {
      "A": "The auditory radiation as it passes the lower lentiform nucleus",
      "B": "The anterior thalamic radiation in the anterior limb of the capsule",
      "C": "The forward looping optic radiation fibers around the temporal horn",
      "D": "The corticobulbar fibers as they enter the cerebral peduncle of the midbrain"
    },
    "answer": "C",
    "explanation": "Fibers that carry the upper field travel in the anterior loop around the temporal horn, which anterior temporal surgery can cross. Auditory fibers do not carry vision. The anterior thalamic radiation relates to prefrontal function, and corticobulbar fibers carry motor commands.",
    "id": 156
  },
  {
    "domain": "connections",
    "chapter": 16,
    "question": "A radiologist wants to reduce false-negative corticospinal tractography next to an edematous glioma. Which action is most sensible?",
    "options": {
      "A": "Lower the stopping threshold without review, so any bundle displayed is accepted",
      "B": "Review source images and the bundle in all planes, and state tracking limits",
      "C": "Delete all streamlines near the lesion so the bundle looks cleaner on the display",
      "D": "Replace the reconstruction with a template tract fitted to the average healthy brain"
    },
    "answer": "B",
    "explanation": "Near edema, anisotropy falls and tracking may stop early. Reviewing source quality and the course in all planes, then stating the limit, is a sound response. Lowering the threshold without review can add false paths. Removing streamlines near the lesion hides the uncertainty, and a template tract does not represent this patient's displaced anatomy.",
    "id": 157
  },
  {
    "domain": "connections",
    "chapter": 16,
    "question": "Which description of the internal capsule is correct?",
    "options": {
      "A": "The genu lies at the bend and contains corticobulbar fibers for cranial motor nuclei",
      "B": "The anterior limb lies between the thalamus and the lentiform nucleus and carries the pyramidal tract",
      "C": "The posterior limb lies between the caudate head and the lentiform nucleus and carries optic fibers",
      "D": "The sublenticular part lies above the lentiform nucleus and carries only association fibers"
    },
    "answer": "A",
    "explanation": "The bend between the limbs holds corticobulbar fibers. The anterior limb is between the caudate head and the lentiform nucleus and is mainly prefrontal. The posterior limb is between the thalamus and the lentiform nucleus. The sublenticular part is beneath the lentiform nucleus and carries auditory and temporal projections.",
    "id": 158
  },
  {
    "domain": "connections",
    "chapter": 16,
    "question": "A patient has ALS-related upper motor neuron signs. FLAIR hyperintensity is seen along the capsule and brainstem. How should the finding be treated?",
    "options": {
      "A": "As diagnostic proof of ALS, so no further evaluation or follow-up is required",
      "B": "As evidence that the corticospinal tract is anatomically normal",
      "C": "As a sign that the scan was acquired in the wrong plane",
      "D": "As a nonspecific sign, read together with the clinical findings"
    },
    "answer": "D",
    "explanation": "Corticospinal T2 or FLAIR hyperintensity occurs in some patients with ALS but is neither sensitive nor specific, and it also occurs in healthy older adults and other conditions. It cannot prove or exclude the disease. It does not indicate normal anatomy, and the acquisition plane has no bearing on it.",
    "id": 159
  },
  {
    "domain": "connections",
    "chapter": 16,
    "question": "Which sequence best describes Wallerian degeneration after a cortical stroke that interrupts corticospinal fibers?",
    "options": {
      "A": "Tract atrophy within the first hour, followed by normal appearance after a week",
      "B": "Late restricted diffusion at one year and no change in anisotropy at any later stage",
      "C": "Early diffusion change and falling anisotropy, then T2 hyperintensity and atrophy",
      "D": "Brightening of the tract on T1 within minutes and permanent normal signal afterward"
    },
    "answer": "C",
    "explanation": "The downstream tract changes over days to months: early diffusion and anisotropy changes, then T2 signal change, then atrophy. Volume loss cannot occur within an hour. Restricted diffusion appears early and not at one year, and the process does not reverse to normal.",
    "id": 160
  },
  {
    "domain": "connections",
    "chapter": 17,
    "question": "A 62-year-old man has fluent speech, intact comprehension, and severe difficulty repeating phrases. Diffusion imaging shows a small acute focus in left deep white matter beneath the supramarginal gyrus. Which pathway is the best anatomic candidate?",
    "options": {
      "A": "Left arcuate fasciculus, arching around the posterior Sylvian fissure",
      "B": "Left frontal aslant tract, running obliquely between the supplementary motor area and inferior frontal gyrus",
      "C": "Left inferior fronto-occipital fasciculus, passing through the extreme capsule beside the insular cortex",
      "D": "Right superior longitudinal fasciculus III, connecting supramarginal gyrus to the ventral premotor cortex"
    },
    "answer": "A",
    "explanation": "The frontal aslant tract lies far more anterior, and injury there tends to reduce speech initiation rather than repetition. The inferior fronto-occipital fasciculus runs lower in the extreme capsule and is associated with semantic errors. A right-sided bundle would not be expected to cause a repetition deficit in a typical right-handed adult with left language dominance.",
    "id": 161
  },
  {
    "domain": "connections",
    "chapter": 17,
    "question": "On a direction-encoded diffusion color map, an axial slice through the centrum semiovale shows a green band lateral to the corona radiata. What is the best interpretation?",
    "options": {
      "A": "The fibers run mainly left to right, which is typical of callosal projections and excludes any association bundle",
      "B": "The fibers run mainly up and down, which identifies the corticospinal tract as the only candidate",
      "C": "The fibers run mainly front to back, which proves this band is the arcuate fasciculus specifically",
      "D": "The fibers run mainly front to back, compatible with a longitudinal bundle, though color alone cannot name it"
    },
    "answer": "D",
    "explanation": "Under the standard convention, red codes left-right orientation and blue codes superior-inferior, so those readings contradict the green coding. Color indicates only the dominant diffusion direction in each voxel, and several different longitudinal bundles share that direction, so the band cannot be assigned to one tract without position and cortical endpoints.",
    "id": 162
  },
  {
    "domain": "connections",
    "chapter": 17,
    "question": "A 66-year-old right-handed woman ignores objects on her left and misses the left half of her plate. FLAIR shows a right subcortical white matter infarct beneath the inferior parietal lobule, and cortex appears spared. Which explanation is best supported?",
    "options": {
      "A": "Disruption of the left uncinate fasciculus, impairing emotional memory retrieval between temporal and frontal regions",
      "B": "Injury to the right inferior longitudinal fasciculus alone, causing a primary loss of the left visual field",
      "C": "Disconnection within the right superior longitudinal system, impairing parietal to frontal attention communication",
      "D": "Damage to the right frontal aslant tract, which controls speech initiation and explains the spatial inattention"
    },
    "answer": "C",
    "explanation": "The uncinate lies in the left temporal and orbitofrontal region and is not a spatial attention pathway. The inferior longitudinal fasciculus supports object recognition, and neglect differs from a field cut because the patient can detect stimuli when prompted. The frontal aslant tract relates to speech and does not explain unattended space.",
    "id": 163
  },
  {
    "domain": "connections",
    "chapter": 17,
    "question": "Coronal and axial images show a hook-shaped white matter bundle crossing the temporal stem between the temporal pole and the orbitofrontal cortex. Which tract is described?",
    "options": {
      "A": "Inferior longitudinal fasciculus, running along the lateral wall of the temporal horn toward the occipital pole",
      "B": "Uncinate fasciculus, curving forward through the temporal stem to prefrontal cortex",
      "C": "Middle longitudinal fasciculus, running within the superior temporal gyrus toward the parieto-occipital region",
      "D": "Vertical occipital fasciculus, linking dorsal and ventral visual cortex in the lateral occipital white matter"
    },
    "answer": "B",
    "explanation": "The inferior longitudinal fasciculus extends back to the occipital lobe rather than hooking forward. The middle longitudinal fasciculus stays in the superior temporal region and does not reach the orbitofrontal cortex. The vertical occipital fasciculus is a short vertical bundle behind the temporal lobe and has no frontal connection.",
    "id": 164
  },
  {
    "domain": "connections",
    "chapter": 17,
    "question": "During awake surgery for a left frontal-insular tumor, electrical stimulation of deep white matter near the extreme capsule causes the patient to name a \"dog\" as a \"cat.\" Which structure is most consistent with this response?",
    "options": {
      "A": "Inferior fronto-occipital fasciculus, whose left-sided stimulation produces semantic substitutions",
      "B": "Superior longitudinal fasciculus I, whose stimulation mainly alters planning and initiation of limb movement",
      "C": "Left frontal aslant tract, whose stimulation typically produces speech arrest without word substitution",
      "D": "Cingulum bundle, whose stimulation reliably produces fluent semantic errors during naming of pictures"
    },
    "answer": "A",
    "explanation": "The first superior longitudinal branch lies dorsal and is tied to spatial attention and movement, not word meaning. Stimulation of the frontal aslant tract is described as interrupting or slowing speech output. The cingulum is a limbic bundle on the medial hemisphere, and it has no reliable stimulation signature for naming errors.",
    "id": 165
  },
  {
    "domain": "connections",
    "chapter": 17,
    "question": "Preoperative tractography in a patient with a left temporoparietal glioma and marked edema shows no arcuate streamlines through the lesion. What is the best interpretation?",
    "options": {
      "A": "Axons in that location have been transected, so the patient will have permanent loss of repetition",
      "B": "The software has proven that the arcuate fasciculus lies entirely outside the tumor margin",
      "C": "The arcuate must be on the opposite side, since tractography never fails near edema",
      "D": "Edema, mass effect and crossing fibers can remove streamlines without transection, so confirm it"
    },
    "answer": "D",
    "explanation": "Absence of a streamline reflects reduced anisotropy and algorithm limits, so it does not show that fibers were cut or that the patient will lose function. Tractography is least reliable around edema, so it cannot prove a bundle lies outside a tumor margin. Fiber anatomy does not move to the opposite hemisphere.",
    "id": 166
  },
  {
    "domain": "connections",
    "chapter": 17,
    "question": "A coronal T2 image at the level of the atrium of the lateral ventricle shows a thick band of white matter immediately lateral to the ventricular wall. Which statement about this band is most accurate?",
    "options": {
      "A": "It is a single tract, the inferior longitudinal fasciculus, and it can be isolated on conventional sequences",
      "B": "It is purely commissural, formed by fibers that cross from one hemisphere through the splenium",
      "C": "It holds optic radiation medially and longitudinal and fronto-occipital fibers laterally, indistinguishable on routine imaging",
      "D": "It is the arcuate fasciculus, which reaches the occipital lobe through the temporal horn wall"
    },
    "answer": "C",
    "explanation": "The sagittal stratum is a composite, so naming it as one inferior longitudinal tract misleads. Commissural fibers cross the midline, whereas this band runs front to back within one hemisphere. The arcuate arches around the Sylvian fissure and does not form the lateral ventricular wall band.",
    "id": 167
  },
  {
    "domain": "connections",
    "chapter": 17,
    "question": "A 45-year-old right-handed man becomes briefly mute after resection near the left supplementary motor area, understands speech, and gradually recovers over several weeks. Which pathway is most plausibly implicated?",
    "options": {
      "A": "Arcuate fasciculus, whose injury produces fluent speech with impaired repetition and preserved speech initiation",
      "B": "Frontal aslant tract, connecting the supplementary motor area to the inferior frontal gyrus and linked to speech initiation",
      "C": "Inferior longitudinal fasciculus, whose injury mainly produces recognition failure for faces and visual objects",
      "D": "Vertical occipital fasciculus, whose injury produces isolated difficulty linking dorsal and ventral visual streams"
    },
    "answer": "B",
    "explanation": "The arcuate would more likely give a repetition deficit while speech starts normally. The inferior longitudinal fasciculus sits in the temporal and occipital lobes, far from this surgical site. The vertical occipital fasciculus is a visual bundle with no known role in speech initiation.",
    "id": 168
  },
  {
    "domain": "connections",
    "chapter": 17,
    "question": "Coronal tractography in a left occipital lesion shows short vertical streamlines in lateral occipital white matter, lateral to the sagittal stratum. Which description best fits the proposed bundle?",
    "options": {
      "A": "A bundle linking dorsal and ventral occipital cortex, hypothesized to integrate location and identity",
      "B": "A bundle carrying visual signals from the thalamus to calcarine cortex, forming part of the optic radiation",
      "C": "A bundle carrying fibers across the splenium to the opposite occipital lobe for interhemispheric transfer",
      "D": "A bundle linking the temporal pole to the orbitofrontal cortex, with proposed roles in emotion"
    },
    "answer": "A",
    "explanation": "The optic radiation is a projection pathway that runs medial within the sagittal stratum and ends in calcarine cortex. Splenial fibers cross the midline, which makes them commissural. The temporal pole to orbitofrontal link describes the uncinate, a hook in the anterior temporal and frontal region.",
    "id": 169
  },
  {
    "domain": "connections",
    "chapter": 17,
    "question": "An automated tract-labeling tool marks a large band as SLF III in a patient with a big left frontal mass, midline shift and marked displacement of the Sylvian fissure. What is the best next step?",
    "options": {
      "A": "Accept the label because the software was trained on thousands of subjects and adjusted for tumors",
      "B": "Discard tractography completely, since any mass invalidates every diffusion measurement in the hemisphere",
      "C": "Use the label for the resection margin, because automation removes the variation of manual seed placement",
      "D": "Treat the label as a hypothesis, check it against displaced landmarks, and report the uncertainty"
    },
    "answer": "D",
    "explanation": "Mass effect moves tissue away from the training distribution, so uncritical acceptance risks a misplaced bundle. Tractography remains useful when checked, so discarding all of it throws away real information. A margin should never rest on one automated output, and manual review, together with mapping when available, is needed.",
    "id": 170
  },
  {
    "domain": "connections",
    "chapter": 18,
    "question": "On a midsagittal image the callosum is thin at its posterior end and absent in the rostrum. Which finding best supports partial agenesis rather than loss after development?",
    "options": {
      "A": "Diffuse cerebral atrophy with widened sulci and ex vacuo enlargement of the lateral ventricles",
      "B": "Parallel lateral ventricles, a high-riding third ventricle, and Probst bundles",
      "C": "A well-formed genu and body with a normal cingulate sulcus pattern on the medial surface",
      "D": "A normal septum pellucidum and a smooth, regular outline of the ventricular roof"
    },
    "answer": "B",
    "explanation": "Parallel ventricles, a high-riding third ventricle, and longitudinal Probst bundles indicate that callosal fibers failed to cross during development. Diffuse atrophy with widened sulci points to acquired loss. A normal cingulate sulcus pattern argues against a developmental failure, since agenesis gives a radial medial sulcal pattern. A normal septum and ventricular roof are not specific.",
    "id": 171
  },
  {
    "domain": "connections",
    "chapter": 18,
    "question": "A coronal image through the interventricular foramen shows two rounded profiles at its anterior margin. Which structure do they most likely represent?",
    "options": {
      "A": "The columns of the fornix arching above the foramen of Monro",
      "B": "The anterior commissure crossing within the lamina terminalis",
      "C": "The mammillothalamic tracts rising in the wall of the third ventricle",
      "D": "The stria terminalis running within the groove beside the caudate nucleus"
    },
    "answer": "A",
    "explanation": "The fornical columns arch over the foramen and appear as paired rounded profiles at its anterior border. The anterior commissure lies lower and in front, as a single transverse band. The mammillothalamic tracts are thin lines in the third ventricular wall. The stria terminalis is too small to appear as these profiles.",
    "id": 172
  },
  {
    "domain": "connections",
    "chapter": 18,
    "question": "A left posterior cerebral artery infarct involves the left occipital cortex and the splenium. What is the expected syndrome?",
    "options": {
      "A": "Reading and writing are both lost because the language cortex itself has been destroyed",
      "B": "Spoken language is lost, but reading and writing remain intact on bedside testing",
      "C": "The patient can read but cannot write because the left hand has become apraxic",
      "D": "The patient writes but cannot read, since visual input cannot reach language areas"
    },
    "answer": "D",
    "explanation": "The left occipital lesion blocks the right visual field, and the splenial lesion blocks input from the intact right occipital cortex, so written words cannot reach language regions, giving alexia without agraphia. Loss of both reading and writing needs a lesion of the language cortex itself. Spoken language is usually spared in this syndrome, and the writing is preserved.",
    "id": 173
  },
  {
    "domain": "connections",
    "chapter": 18,
    "question": "Which course correctly describes the postcommissural fornix?",
    "options": {
      "A": "It passes in front of the anterior commissure and ends in the septal region and striatum",
      "B": "It crosses the midline within the splenium and ends in the opposite hippocampal formation",
      "C": "It passes behind the anterior commissure and descends to the mammillary body",
      "D": "It runs along the caudothalamic groove to end in the bed nucleus of the stria"
    },
    "answer": "C",
    "explanation": "Postcommissural fibers pass behind the anterior commissure and descend through the hypothalamus to the mammillary bodies. Fibers that pass in front of the commissure are precommissural and end in the septal region and ventral striatum. The groove beside the caudate carries the stria terminalis. The fornix does not cross within the splenium.",
    "id": 174
  },
  {
    "domain": "connections",
    "chapter": 18,
    "question": "A 40-year-old man has Dawson fingers on sagittal FLAIR. What feature of the lesions explains their shape?",
    "options": {
      "A": "They track the pericallosal arteries running parallel to the long axis of the callosal body",
      "B": "They follow small veins perpendicular to the callosal and ventricular surface",
      "C": "They arise from Probst bundles that failed to cross the midline during development",
      "D": "They are tracts of the cingulum swollen by edema from obstructive hydrocephalus"
    },
    "answer": "B",
    "explanation": "Demyelinating plaques center on small veins that run perpendicular to the ventricular surface, producing ovoid lesions at the callosal-septal interface. Arterial courses and Probst bundles are not the basis of this pattern. The cingulum runs above the callosum, and hydrocephalus does not produce the ovoid lesion pattern.",
    "id": 175
  },
  {
    "domain": "connections",
    "chapter": 18,
    "question": "A patient has a sudden loss of upward gaze and light-near dissociation after a pineal region tumor. Which structure is most plausibly compressed?",
    "options": {
      "A": "The posterior commissure at the junction of aqueduct and third ventricle",
      "B": "The anterior commissure crossing in the lamina terminalis at the front of the third ventricle",
      "C": "The habenular commissure at the base of the pineal stalk, as the only structure",
      "D": "The hippocampal commissure beneath the splenium of the corpus callosum alone"
    },
    "answer": "A",
    "explanation": "The posterior commissure carries pretectal and vertical gaze fibers, and compression in the pineal region produces the dorsal midbrain syndrome. The anterior commissure is a temporal and olfactory link, the hippocampal commissure is small and not tied to gaze, and the habenular commissure does not account for the pupillary and gaze findings.",
    "id": 176
  },
  {
    "domain": "connections",
    "chapter": 18,
    "question": "A resolution of 5 mm slices is used to measure callosal thickness and the result is compared with a 1 mm isotropic normative sample. What is the main concern?",
    "options": {
      "A": "Thicker slices always overestimate thickness in exactly the same way as thin slices",
      "B": "Callosal thickness cannot be measured on any sagittal sequence, whatever the protocol",
      "C": "Normative samples are valid only when drawn from patients with callosal disease",
      "D": "Partial voluming and slice position alter measurements, so values are not comparable"
    },
    "answer": "D",
    "explanation": "Slice thickness and partial voluming with CSF, fornix, and cingulum alter the apparent callosal margins, so numbers from different protocols are not interchangeable. Callosal thickness can be measured on sagittal images with consistent methods. A normative sample drawn only from diseased callosa would be unsuitable, not required. Thick slices do not bias results uniformly.",
    "id": 177
  },
  {
    "domain": "connections",
    "chapter": 18,
    "question": "Which statement about the mammillothalamic tract is correct?",
    "options": {
      "A": "It connects the amygdala with the septal region along the caudothalamic groove",
      "B": "It joins the hippocampus directly with the cingulate gyrus above the callosum",
      "C": "It joins the mammillary body with the anterior nucleus of the thalamus",
      "D": "It carries visual fibers from the lateral geniculate to the calcarine cortex"
    },
    "answer": "C",
    "explanation": "The mammillothalamic tract ascends from the mammillary body to the anterior thalamic nucleus. The amygdala-septal route is the stria terminalis. The hippocampus reaches the cingulate gyrus indirectly through the loop and not by a direct callosal-level tract. Visual fibers from the geniculate form the optic radiation.",
    "id": 178
  },
  {
    "domain": "connections",
    "chapter": 18,
    "question": "A tractogram of the fornix shows reduced fractional anisotropy in a patient with memory complaints. What is the safest interpretation?",
    "options": {
      "A": "Proof of fornical atrophy that fully explains the memory loss in this patient",
      "B": "A value shaped by CSF partial volume and processing, so method review is needed",
      "C": "Evidence that the hippocampal commissure has been destroyed by the disease process",
      "D": "A definite sign that Wernicke encephalopathy is present in the patient"
    },
    "answer": "B",
    "explanation": "The fornix is thin and bordered by CSF, so anisotropy values depend strongly on resolution and free-water handling. A low value is not proof of atrophy or of any single diagnosis. The hippocampal commissure cannot be isolated by this method, and Wernicke encephalopathy is a clinical diagnosis supported by other findings.",
    "id": 179
  },
  {
    "domain": "connections",
    "chapter": 18,
    "question": "A teenager has MRI showing absent callosum, parallel lateral ventricles, and an enlarged anterior commissure. How should the anterior commissure be understood?",
    "options": {
      "A": "As a possible compensating route that is present in many people with agenesis",
      "B": "As proof that all missing callosal fibers cross through it without any residual deficit",
      "C": "As a mistaken label, since the anterior commissure disappears when the callosum is absent",
      "D": "As a sign that a second developmental abnormality must be present"
    },
    "answer": "A",
    "explanation": "In many people with callosal agenesis the anterior commissure is present and may be enlarged, and it may carry some interhemispheric fibers. That does not mean it fully replaces the callosum, and subtle disconnection may remain. Its presence is not an extra abnormality, and it does not vanish in agenesis.",
    "id": 180
  },
  {
    "domain": "connections",
    "chapter": 19,
    "question": "A patient has loss of pain and temperature on the right face and the left body, with right Horner syndrome. Where is the lesion most likely?",
    "options": {
      "A": "The left lateral medulla, affecting the crossed spinothalamic and trigeminal pathways together",
      "B": "The right ventral pons, affecting the corticospinal fibers and the abducens fascicle together",
      "C": "The right dorsolateral medulla, affecting trigeminal and spinothalamic pathways",
      "D": "The left medial midbrain, affecting the oculomotor fascicle and the red nucleus together"
    },
    "answer": "C",
    "explanation": "The spinal trigeminal tract serves the same side of the face before its fibers cross, and the spinothalamic tract serves the opposite side of the body because it has already crossed, so the lesion lies on the side of the facial loss in the lateral medulla. A left-sided lesion would reverse the pattern, a ventral pontine lesion produces motor findings, and a midbrain lesion would not cause these sensory findings.",
    "id": 181
  },
  {
    "domain": "connections",
    "chapter": 19,
    "question": "A man cannot adduct the right eye on left gaze, while the left eye abducts with nystagmus and convergence is normal. Which structure is most likely involved?",
    "options": {
      "A": "The left abducens nucleus beneath the facial colliculus in the dorsal pons",
      "B": "The right medial longitudinal fasciculus beneath the fourth ventricle",
      "C": "The right oculomotor nucleus in the periaqueductal gray matter of the midbrain",
      "D": "The left medial lemniscus in the pontine tegmentum near the midline"
    },
    "answer": "B",
    "explanation": "Failure of adduction with preserved convergence and abducting nystagmus in the opposite eye points to the medial longitudinal fasciculus on the side of the eye that cannot adduct. An abducens nucleus lesion causes a gaze palsy to its own side, a lesion of the oculomotor nucleus would impair convergence and other muscles, and the medial lemniscus carries sensory fibers.",
    "id": 182
  },
  {
    "domain": "connections",
    "chapter": 19,
    "question": "Where do most corticospinal fibers decussate?",
    "options": {
      "A": "In the lower medulla at the junction with the spinal cord",
      "B": "In the midbrain at the level of the inferior colliculi, below the red nucleus",
      "C": "In the basis pontis, among the transverse pontine fibers and nuclei",
      "D": "In the anterior white commissure of the thoracic spinal cord, a few segments up"
    },
    "answer": "A",
    "explanation": "Most corticospinal fibers cross in the pyramidal decussation at the lower end of the medulla. The midbrain crossing at the inferior collicular level belongs to the superior cerebellar peduncle fibers, and the pontine basis contains scattered uncrossed fascicles. The anterior white commissure is where pain and temperature fibers cross in the cord.",
    "id": 183
  },
  {
    "domain": "connections",
    "chapter": 19,
    "question": "Which finding best distinguishes Weber syndrome from Millard-Gubler syndrome?",
    "options": {
      "A": "Contralateral hemiparesis, which occurs in both and is therefore of no real help at all",
      "B": "A Horner syndrome on the same side, which occurs only in Weber syndrome in practice",
      "C": "Loss of vibration and position sense on the same side of the body, in both syndromes",
      "D": "Oculomotor palsy in Weber syndrome versus abducens and facial palsy in Millard-Gubler"
    },
    "answer": "D",
    "explanation": "Both syndromes include contralateral hemiparesis from corticospinal injury, so that feature does not separate them. The distinguishing feature is the cranial nerve: oculomotor in the midbrain and abducens with facial in the pons. Horner syndrome and loss of vibration sense are not the defining features of either syndrome.",
    "id": 184
  },
  {
    "domain": "connections",
    "chapter": 19,
    "question": "A patient is awake and aware but cannot move the limbs or face and communicates by vertical eye movements and blinking. Which lesion is most consistent?",
    "options": {
      "A": "Bilateral lesions of the dorsal medulla affecting the nucleus ambiguus and the vagal nuclei",
      "B": "A unilateral lesion of the cerebral peduncle affecting the oculomotor fascicle and the crus",
      "C": "Bilateral ventral pontine lesions interrupting corticospinal and corticobulbar fibers",
      "D": "A lesion of the superior colliculus affecting the tectospinal tract and gaze centers"
    },
    "answer": "C",
    "explanation": "Bilateral ventral pontine lesions, often from basilar artery occlusion, interrupt descending motor fibers and spare the tegmental pathways for arousal and vertical gaze. A unilateral peduncular lesion produces a crossed syndrome. Dorsal medullary lesions cause bulbar and autonomic signs, and a collicular lesion would not cause quadriplegia.",
    "id": 185
  },
  {
    "domain": "connections",
    "chapter": 19,
    "question": "Why can a diffusion tensor map show low anisotropy in the pons even when fibers are intact?",
    "options": {
      "A": "Pontine fibers lack myelin in healthy adults, so anisotropy is always low on every map",
      "B": "Crossing pontine fiber systems share voxels, and a single tensor cannot represent both",
      "C": "The pons contains no water at all, which prevents any diffusion measurement in that region",
      "D": "The fourth ventricle changes the color of every neighboring fiber on the diffusion map"
    },
    "answer": "B",
    "explanation": "A single tensor gives an average orientation, so perpendicular fiber populations in one voxel can cancel each other and lower measured anisotropy. Pontine fibers are myelinated, and the pons has plenty of water. The ventricle can add partial volume to nearby voxels but does not recolor fibers.",
    "id": 186
  },
  {
    "domain": "connections",
    "chapter": 19,
    "question": "A medial medullary infarct involving the pyramid, medial lemniscus, and hypoglossal fibers on the right most likely produces which pattern?",
    "options": {
      "A": "Left hemiparesis sparing the face, left position sense loss, and tongue deviation right",
      "B": "Right hemiparesis with facial weakness, right loss of pain sense, and tongue deviation left",
      "C": "Left hemiparesis with left facial palsy, a left Horner syndrome, and a hoarse voice",
      "D": "Right loss of vibration sense, right hemiparesis sparing the face, and tongue deviation left"
    },
    "answer": "A",
    "explanation": "Pyramidal fibers cross below this level and lemniscal fibers have already crossed, so weakness and loss of position sense are on the opposite side, while the hypoglossal fibers have not crossed, so the tongue deviates toward the lesion. A Horner syndrome and facial palsy belong to other syndromes, and a right-sided limb deficit would reverse the sides.",
    "id": 187
  },
  {
    "domain": "connections",
    "chapter": 19,
    "question": "Which statement about the central tegmental tract is correct?",
    "options": {
      "A": "It carries pain and temperature from the body to the ventral posterolateral nucleus",
      "B": "It joins the abducens and oculomotor nuclei for coordinated horizontal gaze",
      "C": "It descends from the superior colliculus and crosses in the dorsal tegmental decussation",
      "D": "It includes descending fibers from the red nucleus region to the inferior olive"
    },
    "answer": "D",
    "explanation": "A large part of the central tegmental tract descends from the parvocellular red nucleus to the ipsilateral inferior olive. The anterolateral system carries pain and temperature. The medial longitudinal fasciculus coordinates eye movements, and the tectospinal tract arises from the superior colliculus.",
    "id": 188
  },
  {
    "domain": "connections",
    "chapter": 19,
    "question": "A small brainstem infarct is suspected on clinical grounds, but the first diffusion-weighted images are normal. What is the best next step?",
    "options": {
      "A": "Conclude that infarction is excluded for now because the first study was normal",
      "B": "Use tractography of the brainstem to prove that the medial lemniscus is interrupted",
      "C": "Consider thin-slice or repeat diffusion imaging, since early false negatives occur",
      "D": "Treat the clinical syndrome as functional in origin because no lesion was seen"
    },
    "answer": "C",
    "explanation": "Small posterior fossa infarcts can be absent early on diffusion imaging, so a convincing syndrome justifies repeat or thin-slice imaging. A normal early study does not exclude infarction. Tractography cannot prove interruption of a small tract, and dismissing a convincing syndrome as functional would be unsafe.",
    "id": 189
  },
  {
    "domain": "connections",
    "chapter": 19,
    "question": "A patient has left hemiparesis after a lesion above the pyramidal decussation. Which statement best explains the side of weakness?",
    "options": {
      "A": "The corticospinal fibers have not yet crossed, so the weakness appears on the same side",
      "B": "The corticospinal fibers cross below the lesion, so weakness is contralateral",
      "C": "The lesion has damaged the spinothalamic tract, which crosses at the pons",
      "D": "The weakness arises from a left-sided lesion that is fully compensated by the right"
    },
    "answer": "B",
    "explanation": "The fibers cross at the lower medulla, below the level of the lesion, so the cord receives them from the opposite hemisphere and the weakness is contralateral to the lesion. Same-sided weakness would follow a lesion below the decussation. The spinothalamic tract carries sensation and crosses in the spinal cord.",
    "id": 190
  },
  {
    "domain": "connections",
    "chapter": 20,
    "question": "A patient has a right cerebral hemispheric infarct. Cerebellar perfusion is reduced on which side, and by which mechanism?",
    "options": {
      "A": "The right hemisphere, by direct extension of the infarct through the tentorium into the posterior fossa",
      "B": "Both sides equally, because the vermis receives only bilateral cortical input from the cerebrum",
      "C": "The right hemisphere, because the cerebellum acts through a same-side pathway from the cortex",
      "D": "The left hemisphere, because pontine crossing sends cortical input to the opposite side"
    },
    "answer": "D",
    "explanation": "Corticopontine fibers synapse in the ipsilateral pons, and pontocerebellar fibers cross to the opposite cerebellar hemisphere, so reduced cortical drive appears as reduced activity on the contralateral side. Infarcts do not extend through the tentorium to the cerebellum, the same-side pathway is not the main route, and the effect is not equal on both sides.",
    "id": 191
  },
  {
    "domain": "connections",
    "chapter": 20,
    "question": "Which feature distinguishes the middle cerebellar peduncle from the superior peduncle?",
    "options": {
      "A": "The middle peduncle carries mainly efferent output to the thalamus and the red nucleus",
      "B": "The middle peduncle lies beside the medullary olive and the floor of the fourth ventricle",
      "C": "The middle peduncle is purely afferent, carrying fibers from the opposite pontine nuclei",
      "D": "The middle peduncle decussates in the midbrain at the level of the inferior colliculi"
    },
    "answer": "C",
    "explanation": "The middle peduncle contains only incoming pontocerebellar fibers that cross within the pons. The efferent projection to the red nucleus and thalamus belongs to the superior peduncle, which also decussates in the midbrain. The structure beside the medulla and the floor of the fourth ventricle is the inferior peduncle.",
    "id": 192
  },
  {
    "domain": "connections",
    "chapter": 20,
    "question": "A left dentate lesion is followed months later by olivary enlargement. Which olive is expected to be affected?",
    "options": {
      "A": "The left inferior olive, because the left dentate nucleus projects directly down to it",
      "B": "The right inferior olive, reached through the opposite red nucleus and tegmental tract",
      "C": "Both olives equally, because the central tegmental tract is bilateral at the medulla",
      "D": "Neither olive, because the olive receives its input only from the spinal cord and cortex"
    },
    "answer": "B",
    "explanation": "The dentate output crosses to the opposite red nucleus, and the central tegmental tract then runs to the olive on the red nucleus side, which is opposite the dentate lesion. The dentate does not project directly to the olive, the tract is not bilateral in this sense, and the olive receives input from several sources besides the cord.",
    "id": 193
  },
  {
    "domain": "connections",
    "chapter": 20,
    "question": "Which imaging feature best supports hypertrophic olivary degeneration over a new medullary infarct?",
    "options": {
      "A": "Delayed T2 hyperintensity and swelling with no diffusion restriction",
      "B": "Avid enhancement of the olive on early postcontrast images, with local mass effect",
      "C": "Marked T2 hypointensity of the olive from blood products or iron deposition",
      "D": "Restricted diffusion in the olive with a sharp arterial territory border on the map"
    },
    "answer": "A",
    "explanation": "Hypertrophic olivary degeneration follows an interruption of the dentato-rubro-olivary loop and appears as delayed T2 hyperintensity and swelling, usually without restricted diffusion or enhancement. Restricted diffusion and an arterial border would suggest infarction. T2 hypointensity suggests blood products or iron, and avid enhancement would point to tumor or inflammation.",
    "id": 194
  },
  {
    "domain": "connections",
    "chapter": 20,
    "question": "Which statement about the dentato-rubro-thalamic tract is most accurate?",
    "options": {
      "A": "It joins the red nucleus directly with the inferior olive through the inferior peduncle of the cerebellum",
      "B": "It carries dorsal column information to the ventral posterior nucleus of the thalamus and cortex",
      "C": "It arises from the pontine nuclei and enters the opposite cerebellar hemisphere through the middle peduncle",
      "D": "It arises in the dentate nucleus, crosses in the midbrain, and reaches the ventral intermediate thalamus"
    },
    "answer": "D",
    "explanation": "The tract is the main output from the dentate through the superior peduncle, crossing in the midbrain and reaching the ventral intermediate region of the thalamus. Pontine nuclei send fibers into the middle peduncle. The medial lemniscus carries dorsal column information. The red nucleus connects to the olive through the central tegmental tract, not the inferior peduncle.",
    "id": 195
  },
  {
    "domain": "connections",
    "chapter": 20,
    "question": "During thalamic stimulation for tremor, the patient reports tingling of the contralateral hand. Which neighboring structure is most likely activated?",
    "options": {
      "A": "The optic radiation lying lateral to the temporal horn of the lateral ventricle",
      "B": "The anterior limb of the internal capsule, which carries prefrontal fibers",
      "C": "The medial lemniscus or ventral posterior thalamus lying behind the target",
      "D": "The fornix beneath the corpus callosum, which relates mainly to memory circuits"
    },
    "answer": "C",
    "explanation": "Paresthesias after stimulation of this region commonly reflect spread to somatosensory pathways behind the target. Current reaching the capsule more often produces muscle contractions. The anterior limb, optic radiation, and fornix are too far away or have unrelated functions.",
    "id": 196
  },
  {
    "domain": "connections",
    "chapter": 20,
    "question": "A radiologist sees a dark, folded band in the cerebellar white matter on susceptibility-weighted images. What does it represent?",
    "options": {
      "A": "The superior peduncle decussation at the level of the inferior colliculi",
      "B": "The dentate nucleus, whose iron content shortens T2 and T2* signal",
      "C": "The inferior olive, which is bright because of water content",
      "D": "The vermis, which has a uniformly low signal in adults"
    },
    "answer": "B",
    "explanation": "The dentate nucleus is rich in iron and appears dark on T2, gradient echo, and susceptibility-weighted images. The decussation lies in the midbrain, not in the cerebellar white matter. The olive is in the medulla, and the vermis does not have uniform low signal.",
    "id": 197
  },
  {
    "domain": "connections",
    "chapter": 20,
    "question": "A patient who has had many contrast-enhanced MRI studies shows T1 hyperintensity in both dentate nuclei. What is the best interpretation?",
    "options": {
      "A": "A possible sign of gadolinium retention, compared with contrast history and agent type",
      "B": "Evidence of bilateral cerebellar infarction from repeated embolic events over several years",
      "C": "Proof of calcification, which should be confirmed by a quantitative mapping method",
      "D": "A typical sign of hypertrophic olivary degeneration of the medulla in these patients"
    },
    "answer": "A",
    "explanation": "T1 hyperintensity in the dentate and globus pallidus after repeated exposure to some linear gadolinium agents suggests retention, and the interpretation depends on the history. Infarction shows diffusion restriction and a territory, calcification is not a typical cause, and olivary degeneration affects the medulla.",
    "id": 198
  },
  {
    "domain": "connections",
    "chapter": 20,
    "question": "Which finding in a pontine infarct patient supports transverse pontocerebellar fiber loss?",
    "options": {
      "A": "Loss of the dorsal spinocerebellar tract in the dorsal medulla and upper cervical cord",
      "B": "Enlargement of both inferior olives within the first week after the pontine event",
      "C": "Bright signal in both dentate nuclei on T1-weighted images only",
      "D": "A T2 hyperintense cross in the basis pontis and later smaller middle peduncles"
    },
    "answer": "D",
    "explanation": "Loss of transverse fibers can leave a T2 hyperintense cross pattern in the pons and subsequent thinning of the middle peduncles. Olivary change takes weeks to appear and follows a different circuit. T1 hyperintensity of the dentate suggests gadolinium retention, and the spinocerebellar tract belongs to the medulla and cord.",
    "id": 199
  },
  {
    "domain": "connections",
    "chapter": 20,
    "question": "A tractography report of the dentato-rubro-thalamic tract is offered for surgical targeting. What is the most appropriate response?",
    "options": {
      "A": "Accept it, since tractography gives a certain location for the stimulating electrode in surgery",
      "B": "Reject it automatically, because tractography cannot be used in the living human brain",
      "C": "Treat it as a planning aid checked against anatomy, data quality, and intraoperative testing",
      "D": "Replace anatomical landmarks entirely with the model because the tract looks smooth and complete"
    },
    "answer": "C",
    "explanation": "The tract is thin and lies in a crossing-fiber region, so a reconstruction is a candidate to be checked, not a certain location. Rejecting all tractography discards a useful aid. Replacing anatomical landmarks with a model ignores that smooth output can be wrong.",
    "id": 200
  },
  {
    "domain": "advanced_mri",
    "chapter": 21,
    "question": "A voxel gives a signal of 800 units at b equal to 0 and 400 units at b equal to 1000 s/mm2. What is the approximate ADC?",
    "options": {
      "A": "About 0.69 x 10 to the minus 3 square millimeters per second",
      "B": "About 2.0 x 10 to the minus 3 square millimeters per second",
      "C": "Roughly 0.40 x 10 to the minus 3 square millimeters per second",
      "D": "About 1.4 x 10 to the minus 3 square millimeters per second"
    },
    "answer": "A",
    "explanation": "The ADC equals the natural logarithm of the signal ratio divided by b. The ratio is 2, the logarithm is about 0.69, and dividing by 1000 gives 0.69 x 10 to the minus 3. The other values correspond to a different ratio or to a calculation that omits the logarithm or the b-value.",
    "id": 201
  },
  {
    "domain": "advanced_mri",
    "chapter": 21,
    "question": "A voxel in the centrum semiovale contains two perpendicular fiber bundles of similar size. What does a single tensor typically show?",
    "options": {
      "A": "A very high FA with a principal direction along one of the two bundles shown",
      "B": "A normal FA because the tensor can represent any number of bundles at once",
      "C": "An FA of exactly zero because the signal is entirely lost in the voxel",
      "D": "A reduced FA with a principal direction belonging to neither bundle"
    },
    "answer": "D",
    "explanation": "A single tensor averages orientation, so crossing makes diffusion look more equal in all directions and lowers FA, and the main direction may fall between the bundles. The tensor cannot represent several bundles, and the signal is not lost. FA of exactly zero is unlikely, and a very high value would need one dominant direction.",
    "id": 202
  },
  {
    "domain": "advanced_mri",
    "chapter": 21,
    "question": "Which statement about fractional anisotropy is most accurate?",
    "options": {
      "A": "FA measures myelin content and therefore falls only in demyelinating disease of the brain",
      "B": "FA of 1 is the healthiest value and is typically found in cortex and CSF spaces",
      "C": "FA is a nonspecific index that changes with axon loss, edema, and crossing",
      "D": "FA is independent of the acquisition protocol, scanner, and software that were used"
    },
    "answer": "C",
    "explanation": "FA reflects the degree of directional dependence of diffusion, which many factors change, so it cannot identify a cause. It is not a direct myelin measure, it is low rather than high in cortex and CSF, and it varies with protocol, noise, and processing.",
    "id": 203
  },
  {
    "domain": "advanced_mri",
    "chapter": 21,
    "question": "What is the main advantage of constrained spherical deconvolution over the single tensor?",
    "options": {
      "A": "It requires fewer gradient directions than the tensor and so allows much shorter scans",
      "B": "It can represent several fiber populations within a single voxel",
      "C": "It measures axon diameter directly in each voxel of the white matter",
      "D": "It removes all false-positive streamlines in the final tractogram it produces"
    },
    "answer": "B",
    "explanation": "Constrained spherical deconvolution gives a distribution with several lobes, so crossing fibers can be represented. It usually needs more directions, not fewer, and it does not remove false streamlines by itself. Axon diameter is not measured directly by this model.",
    "id": 204
  },
  {
    "domain": "advanced_mri",
    "chapter": 21,
    "question": "A probabilistic tracking result is broader than a deterministic one. What is the best interpretation?",
    "options": {
      "A": "Each method has its own error tendencies, so both need review",
      "B": "The deterministic result is always correct because it is reproducible on every run",
      "C": "The probabilistic result is always more accurate because it covers more tissue",
      "D": "The difference proves that the diffusion data are corrupted beyond any use"
    },
    "answer": "A",
    "explanation": "Probabilistic tracking samples uncertainty and may reveal real branches but also false paths. Deterministic tracking is reproducible but can follow an error indefinitely. Neither is automatically right, and a difference between methods does not show that the data are corrupted.",
    "id": 205
  },
  {
    "domain": "advanced_mri",
    "chapter": 21,
    "question": "What is the purpose of SIFT-type filtering of a whole-brain tractogram?",
    "options": {
      "A": "To increase the number of streamlines so that every voxel is visited equally often",
      "B": "To remove the need for a fiber orientation model before the tracking step",
      "C": "To prove that every remaining streamline follows a real axon in the tissue",
      "D": "To make streamline counts in a bundle better reflect estimated fiber density"
    },
    "answer": "D",
    "explanation": "The filter removes or weights streamlines so that streamline density in a voxel is consistent with the fiber orientation distribution, which makes counts more interpretable. It needs an orientation model, it cannot prove that streamlines are axons, and it reduces rather than increases the number of streamlines.",
    "id": 206
  },
  {
    "domain": "advanced_mri",
    "chapter": 21,
    "question": "Which reference is most appropriate for testing whether an algorithm recovers a known bundle configuration?",
    "options": {
      "A": "A tractogram from a different algorithm run on the very same data",
      "B": "A direction color map computed from the same scan and model",
      "C": "A phantom of known fiber geometry, or an animal tracer study",
      "D": "The opinion of the operator who set the tracking parameters in the software"
    },
    "answer": "C",
    "explanation": "Validation needs a reference that does not share the assumptions of the method, such as a phantom with known geometry or tracer anatomy. Agreement between two tractograms may share the same bias, a color map from the same scan is not independent, and an operator's opinion is not an anatomical standard.",
    "id": 207
  },
  {
    "domain": "advanced_mri",
    "chapter": 21,
    "question": "A longitudinal study changes scanner software between visits, and mean FA in a tract rises by 3 percent. What is the best response?",
    "options": {
      "A": "Report it as true improvement of the tract because the FA value rose",
      "B": "Treat it as unexplained until protocol and software effects are assessed",
      "C": "Ignore the software change because FA is not influenced by processing steps",
      "D": "Conclude that the tract was already damaged at the first visit"
    },
    "answer": "B",
    "explanation": "Diffusion measures depend on acquisition and processing, so a software change is a possible cause of a small difference. Calling it improvement or damage assumes biology, and FA is influenced by processing, so ignoring the change is unjustified.",
    "id": 208
  },
  {
    "domain": "advanced_mri",
    "chapter": 21,
    "question": "A tractogram of a language pathway shows a smooth, continuous bundle, yet the diffusion images show motion and susceptibility distortion at the region. What should the reviewer conclude?",
    "options": {
      "A": "The result cannot be trusted until quality and registration are reviewed",
      "B": "The smooth appearance proves that the data quality is entirely adequate",
      "C": "The bundle is certainly correct because it looks complete and continuous",
      "D": "The distortion has no effect on tracking because tracking uses only direction data"
    },
    "answer": "A",
    "explanation": "Distorted or misregistered data can produce a smooth bundle in the wrong place. Smoothness and completeness reflect the algorithm and its constraints, not accuracy, and distortion alters the orientation estimates that tracking relies on.",
    "id": 209
  },
  {
    "domain": "advanced_mri",
    "chapter": 21,
    "question": "A deep learning tool estimates fiber orientation from a short acquisition in a patient with a large tumor. Which concern is most important?",
    "options": {
      "A": "Whether the tool was released this year and who the vendor is",
      "B": "Whether the tool can display the result in color on the viewer",
      "C": "Whether the output file size is small enough for the archive",
      "D": "Whether it was trained on similar tumors and scanners"
    },
    "answer": "D",
    "explanation": "A model trained on healthy adults with a standard protocol may fail on distorted anatomy and different acquisitions, and it may fill in detail that the data cannot contain. Display color, file size, and release date do not address validity.",
    "id": 210
  },
  {
    "domain": "advanced_mri",
    "chapter": 22,
    "question": "A patient develops a strong cluster in a language task that sits along a surface draining vein. Which statement best explains the risk?",
    "options": {
      "A": "Veins contain no hemoglobin, so any signal found along them must be pure instrumental noise",
      "B": "Draining veins carry changed deoxyhemoglobin, so the signal can be real yet displaced",
      "C": "Veins increase neural firing in the neighboring cortex, so they always lie within the language area",
      "D": "Veins are only visible on spin-echo images, so the cluster cannot be a gradient-echo finding"
    },
    "answer": "B",
    "explanation": "Blood in draining veins carries the changed deoxyhemoglobin content and gives a genuine signal change, but it may appear some distance from the neurons that caused it. Veins do not drive firing, they are visible on gradient-echo images, and they do contain hemoglobin, so dismissing the signal as noise or treating it as proof of language cortex are both errors.",
    "id": 211
  },
  {
    "domain": "advanced_mri",
    "chapter": 22,
    "question": "Why can a lenient statistical threshold push a lateralization index toward zero?",
    "options": {
      "A": "It adds noise and non-language voxels to both hemispheres, which dilutes the true asymmetry",
      "B": "It removes weak voxels from both hemispheres and leaves only the strongest left frontal signal",
      "C": "It changes the signal from gradient-echo to spin-echo contrast in the right hemisphere",
      "D": "It forces the language task to be performed with greater effort by the patient"
    },
    "answer": "A",
    "explanation": "Lowering the threshold admits more voxels, including noise, venous signal and activation related to non-language processes, and these accumulate on both sides and wash out a real difference. A stricter threshold does the reverse. The threshold is a statistical choice made after acquisition and does not change the pulse sequence or the effort the patient used.",
    "id": 212
  },
  {
    "domain": "advanced_mri",
    "chapter": 22,
    "question": "A high-grade glioma lies beside the motor strip, and finger tapping gives weak activation on that side while the patient moves normally. What is the best interpretation?",
    "options": {
      "A": "The strong asymmetry shows that the hemisphere has switched dominance for hand movement",
      "B": "The motor cortex beside the tumor has been destroyed and the patient has recovered by relearning",
      "C": "The patient did not move the hand during the task, so the map must be discarded",
      "D": "BOLD can be absent despite intact neurons, so weak signal does not prove nonfunction"
    },
    "answer": "D",
    "explanation": "A tumor can blunt local vascular reactivity so that neural work does not raise blood flow in the usual way, producing a false negative that is called neurovascular uncoupling. Normal movement argues against destroyed cortex and against poor performance. Hand dominance for movement does not switch to the other hemisphere because of weak signal on one side.",
    "id": 213
  },
  {
    "domain": "advanced_mri",
    "chapter": 22,
    "question": "Which spatial smoothing choice has what consequence?",
    "options": {
      "A": "Larger kernels sharpen cluster borders and separate adjacent foci that were previously merged",
      "B": "Smoothing removes the need for registration because it aligns the brain to the template",
      "C": "Larger kernels raise signal-to-noise ratio but blur borders and can merge nearby foci",
      "D": "Smoothing is applied to the structural image only and never affects the statistics"
    },
    "answer": "C",
    "explanation": "Smoothing averages neighboring voxels, which improves signal-to-noise ratio and tolerance of small misalignment but spreads activation and can fuse separate foci. It does not sharpen borders and it is not a registration step. It is usually applied to the functional data and changes the statistics that follow.",
    "id": 214
  },
  {
    "domain": "advanced_mri",
    "chapter": 22,
    "question": "A resting-state analysis shows reduced correlation between the posterior cingulate and the medial prefrontal cortex. What can be inferred directly?",
    "options": {
      "A": "The cingulum has been transected, as proven by the reduced correlation between the regions",
      "B": "The regions fluctuate together less than expected, with the cause still undetermined",
      "C": "The default mode network has been permanently disabled throughout this patient's brain",
      "D": "The patient has a memory disorder that is fully explained by this single correlation value"
    },
    "answer": "B",
    "explanation": "Functional connectivity is a statistical coherence between time series and not an anatomic measurement. Reduced correlation can arise from tract injury, cortical injury, vascular change, arousal state, motion or analysis choices. It does not prove a transected tract, permanent loss of network function or a memory disorder.",
    "id": 215
  },
  {
    "domain": "advanced_mri",
    "chapter": 22,
    "question": "Which region belongs to the core of the default mode network?",
    "options": {
      "A": "The precuneus and posterior cingulate cortex together with the medial prefrontal cortex",
      "B": "The calcarine cortex and lingual gyrus surrounding the occipital pole of each hemisphere",
      "C": "The precentral gyrus at the hand knob of the central sulcus and the adjacent postcentral gyrus",
      "D": "The frontal eye field and the intraparietal sulcus used for voluntary spatial attention control"
    },
    "answer": "A",
    "explanation": "The default mode network is anchored in medial prefrontal and posterior medial cortex along with lateral parietal and temporal nodes. The calcarine and lingual cortex belong to the visual network, the hand knob to the sensorimotor network, and the frontal eye field with the intraparietal sulcus to the dorsal attention network.",
    "id": 216
  },
  {
    "domain": "advanced_mri",
    "chapter": 22,
    "question": "Why is it hard to compare event timing between two cortical regions with fMRI?",
    "options": {
      "A": "The BOLD signal arises only in white matter, where conduction speed is constant across regions",
      "B": "The scanner collects every volume exactly once per hour, so any timing information is unavailable",
      "C": "The statistical map displays only the sign of activation without any information on spatial position",
      "D": "The response is delayed, smooth and variable, so differences of hundreds of milliseconds are lost"
    },
    "answer": "D",
    "explanation": "The response begins after a lag of one to two seconds, peaks near five to six seconds and varies with region and vascular state, so small neural timing differences are hidden. Volumes are acquired every few seconds, not hourly. A map has spatial position, and the signal arises mainly in gray matter and nearby veins.",
    "id": 217
  },
  {
    "domain": "advanced_mri",
    "chapter": 22,
    "question": "A map shows a rim of signal around the brain edge and stripes along CSF spaces during tongue movement. What is the most likely cause?",
    "options": {
      "A": "Neurovascular uncoupling in the cortex lying directly beneath the skull",
      "B": "True language cortex distributed along every sulcus of the brain surface",
      "C": "Task-correlated head motion producing false activation at tissue boundaries",
      "D": "A faulty statistical threshold that is too strict and removes all true signal"
    },
    "answer": "C",
    "explanation": "Tongue movement often moves the head with the task, and edge and stripe patterns at tissue and CSF boundaries are the typical signature of motion artifact. Language cortex does not follow the brain rim, uncoupling would reduce and not add signal, and a strict threshold shrinks clusters instead of creating edge patterns.",
    "id": 218
  },
  {
    "domain": "advanced_mri",
    "chapter": 22,
    "question": "How should a clinician view a cluster boundary in a clinical language map?",
    "options": {
      "A": "As an arbitrary border set only by the scanner manufacturer, with no relation to the data",
      "B": "As a border produced by the chosen threshold, so it should be seen at several thresholds",
      "C": "As an exact border between eloquent and non-eloquent cortex that can guide resection limits alone",
      "D": "As a result that is invalid whenever the patient moves even slightly during the scan"
    },
    "answer": "B",
    "explanation": "The edge of a cluster is made by the threshold: lowering it enlarges the cluster and raising it shrinks the cluster. The map therefore cannot serve alone as a resection boundary. The border is related to the data and not set by a manufacturer, and slight motion is expected and handled in preprocessing rather than invalidating the study.",
    "id": 219
  },
  {
    "domain": "advanced_mri",
    "chapter": 22,
    "question": "An automated tool labels a symmetric language network in a patient with a large left temporal mass. What is the best action?",
    "options": {
      "A": "Review it as a candidate against anatomy, motion, tumor margin and other mapping data",
      "B": "Delete the tool output and use only the structural scan to describe language function",
      "C": "Accept the output because a symmetric network is always the correct finding in adults",
      "D": "Report it as definitive proof that language is bilateral and surgery is therefore safe"
    },
    "answer": "A",
    "explanation": "A tool trained on typical anatomy may misassign networks when a mass displaces cortex, so its output needs review against the images and other evidence. Symmetry is not always correct and does not prove bilateral language, and discarding the output wastes useful information that can guide where to look. Surgical safety is never established by one automated map.",
    "id": 220
  },
  {
    "domain": "advanced_mri",
    "chapter": 23,
    "question": "A dynamic susceptibility perfusion map of a leaky, enhancing tumor shows a blood volume lower than expected. What is the most likely technical explanation?",
    "options": {
      "A": "The tumor contains no capillaries, so contrast can never reach any part of the lesion",
      "B": "The echo-planar acquisition samples only the arterial input and never the tissue itself",
      "C": "Leaked contrast shortens T1 and masks the signal fall, so volume is underestimated",
      "D": "Gadolinium is diamagnetic, so it raises signal in every vessel during its passage"
    },
    "answer": "C",
    "explanation": "A broken barrier lets agent enter the interstitium, where T1 shortening raises signal and offsets the susceptibility drop. Tumors are usually vascular, so absent capillaries is not the cause. The acquisition samples tissue and the arterial input. Gadolinium is paramagnetic and lowers signal during passage.",
    "id": 221
  },
  {
    "domain": "advanced_mri",
    "chapter": 23,
    "question": "Why is a post-labeling delay that is too short problematic in arterial spin labeling?",
    "options": {
      "A": "The labeling pulse turns diamagnetic and cancels the control image before subtraction occurs",
      "B": "Labeled blood has not reached tissue yet, so arterial signal appears and flow looks wrong",
      "C": "The scanner switches itself to dynamic susceptibility mode and injects contrast automatically",
      "D": "The delay sets only the slice thickness and has no effect on the perfusion estimate"
    },
    "answer": "B",
    "explanation": "If imaging begins before labeled blood arrives in tissue, signal remains in arteries, and slow-flow territories look falsely hypoperfused. The pulse does not change magnetic character, the scanner does not switch modes, and the delay does not set slice thickness.",
    "id": 222
  },
  {
    "domain": "advanced_mri",
    "chapter": 23,
    "question": "On a quantitative susceptibility map, a basal ganglia focus has negative susceptibility relative to water. Which source is favored?",
    "options": {
      "A": "Calcification, because calcium is diamagnetic and gives a negative susceptibility value",
      "B": "Deoxygenated blood within a small draining vein, because deoxyhemoglobin is diamagnetic in tissue",
      "C": "Ferritin-bound iron accumulating with age in the pallidum, because iron is diamagnetic",
      "D": "Hemosiderin from an old microbleed, because hemosiderin always gives negative susceptibility values"
    },
    "answer": "A",
    "explanation": "Calcium is diamagnetic and gives negative susceptibility. Deoxyhemoglobin, ferritin iron and hemosiderin are paramagnetic and give positive values. A negative sign therefore separates calcified foci from blood products in a way magnitude images cannot.",
    "id": 223
  },
  {
    "domain": "advanced_mri",
    "chapter": 23,
    "question": "A long-echo proton spectrum shows a doublet at 1.3 ppm that points downward. What does the inversion indicate?",
    "options": {
      "A": "A negative creatine peak caused by a faulty water suppression pulse during acquisition",
      "B": "Choline reversal caused by active demyelination of the tissue sampled in the voxel",
      "C": "A reversal of the main magnetic field direction during the spectroscopic acquisition",
      "D": "J-coupled lactate at intermediate or long echo time, which separates it from lipid"
    },
    "answer": "D",
    "explanation": "J-coupling inverts the lactate doublet at echo times near 135 to 144 milliseconds, while lipids do not invert in the same way. Creatine and choline peaks do not invert for these reasons, and the field does not reverse during acquisition.",
    "id": 224
  },
  {
    "domain": "advanced_mri",
    "chapter": 23,
    "question": "Which statement about N-acetylaspartate on proton spectroscopy is most accurate?",
    "options": {
      "A": "A marker that rises specifically with gliosis and is therefore regarded as a glial marker",
      "B": "A compound found only in cerebrospinal fluid and never in any brain tissue sample",
      "C": "A marker of neuronal and axonal integrity that is not a direct count of neurons",
      "D": "A creatine precursor whose main resonance sits near 3.9 ppm in the spectrum"
    },
    "answer": "C",
    "explanation": "N-acetylaspartate near 2.0 ppm falls with neuronal or axonal loss or dysfunction and is not a precise count of neurons. The glial marker is myo-inositol. The metabolite is found in tissue, and it is not a creatine precursor.",
    "id": 225
  },
  {
    "domain": "advanced_mri",
    "chapter": 23,
    "question": "Why are myelin-sensitive measures such as magnetization transfer ratio not direct measures of myelin?",
    "options": {
      "A": "They are acquired only in the spinal cord, where myelin is absent from the tissue",
      "B": "Edema, inflammation and axonal loss also change it, so a drop is not specific",
      "C": "They depend only on the color scale chosen when the image is finally displayed",
      "D": "They measure the speed of electrical conduction along axons in meters per second"
    },
    "answer": "B",
    "explanation": "Several processes lower magnetization transfer, so a drop cannot be assigned to myelin alone. These measures are used in the brain, are numeric and not a display color, and do not measure conduction velocity.",
    "id": 226
  },
  {
    "domain": "advanced_mri",
    "chapter": 23,
    "question": "Which feature makes MP2RAGE attractive for quantitative T1 mapping at high field?",
    "options": {
      "A": "The T1 map is largely insensitive to transmit field inhomogeneity at high field",
      "B": "It requires no radiofrequency pulses at all, so heating is never a concern",
      "C": "It measures T2 relaxation by sampling a single very long echo after each excitation",
      "D": "It is acquired in under one second for the whole brain at high resolution"
    },
    "answer": "A",
    "explanation": "The sequence uses two inversion-delayed readouts whose ratio cancels many biases, including transmit inhomogeneity. It does use radiofrequency pulses, yields T1 and not T2 and takes minutes, not a second.",
    "id": 227
  },
  {
    "domain": "advanced_mri",
    "chapter": 23,
    "question": "On susceptibility-weighted imaging, a thin linear dark structure runs perpendicular to the ventricle and is continuous with a subependymal vein. What is it most likely?",
    "options": {
      "A": "A calcified fold of choroid plexus lying along the wall of the lateral ventricle",
      "B": "A chronic hemosiderin deposit in the caudate head from an old hemorrhage",
      "C": "A metal fragment lying on the scalp and distorting the nearby field locally",
      "D": "A deep medullary vein carrying deoxygenated blood toward a subependymal vein"
    },
    "answer": "D",
    "explanation": "Deep medullary veins course toward the ventricle and drain into subependymal veins, appearing as thin dark branches. Calcification and hemosiderin appear as foci rather than continuous lines, and a scalp fragment would lie outside the brain with distortion.",
    "id": 228
  },
  {
    "domain": "advanced_mri",
    "chapter": 23,
    "question": "A radiologist wants to compare T2 values in the hippocampus on two scanners. What is the best approach?",
    "options": {
      "A": "Compare gray-scale brightness on weighted images, because brightness is the same as T2",
      "B": "Assume the values are identical, because both scanners operate at 3 tesla",
      "C": "Use one validated method and record field strength, protocol and software version",
      "D": "Use only the left hippocampus and rescale its values by an arbitrary factor"
    },
    "answer": "C",
    "explanation": "Quantitative values depend on method, field strength and inhomogeneity corrections, so comparison needs a consistent method or demonstrated harmonization. Weighted-image brightness mixes several properties. Equal field strength does not make methods equivalent, and arbitrary scaling is not validated.",
    "id": 229
  },
  {
    "domain": "advanced_mri",
    "chapter": 23,
    "question": "An AI tool generates a synthetic perfusion map from conventional images and the map looks smooth. What is the best response?",
    "options": {
      "A": "Use it to read cerebral blood flow in milliliters per 100 grams per minute",
      "B": "Treat it as a prediction to be checked against source data and the validation population",
      "C": "Accept it as accurate, because smooth maps are always more reliable than noisy ones",
      "D": "Permanently replace arterial spin labeling and contrast perfusion with the synthetic output"
    },
    "answer": "B",
    "explanation": "A synthetic map is a prediction about an image based on training data, and it is not a measurement of blood flow. Smoothness is no evidence of accuracy, and replacing validated measurements with a prediction without evidence of equivalence is unsafe.",
    "id": 230
  },
  {
    "domain": "advanced_mri",
    "chapter": 24,
    "question": "In a structural connectome, what does a streamline count between two parcels most directly represent?",
    "options": {
      "A": "An exact count of the myelinated axons that physically run between the two parcels",
      "B": "A direct count of the synapses formed between the neurons of the two parcels",
      "C": "A measure of how strongly the activity in the two parcels correlates over time",
      "D": "A model-derived tally of trajectories shaped by seeding, region size and method"
    },
    "answer": "D",
    "explanation": "The count is a model-derived tally of virtual trajectories that depends on seeding, region size, path length and algorithm. It is not a count of axons, a direct measure of synapses, or a measure of functional coupling, which is derived from time series instead.",
    "id": 231
  },
  {
    "domain": "advanced_mri",
    "chapter": 24,
    "question": "Two groups differ in global efficiency when a fixed edge-weight threshold is used, and one group has weaker connections overall. What is the best next step?",
    "options": {
      "A": "Report one efficiency value at the fixed threshold and attribute the gap to topology",
      "B": "Treat density as irrelevant and conclude that white matter has clearly degenerated",
      "C": "Compare at matched densities and against null models before reading topology",
      "D": "Enlarge the atlas to many more regions so that density no longer matters at all"
    },
    "answer": "C",
    "explanation": "A fixed weight threshold gives the groups different edge densities, so efficiency may differ for that reason. Comparing at matched densities and against null models separates topology from density. Reporting a single value, treating density as irrelevant, or increasing the atlas size does not address the confound.",
    "id": 232
  },
  {
    "domain": "advanced_mri",
    "chapter": 24,
    "question": "A functional connectome shows stronger correlations between nearby regions in patients than in controls, and the patients had greater head motion. What is the best interpretation?",
    "options": {
      "A": "The stronger local coupling proves that patients have greater local connectivity than controls",
      "B": "Motion creates distance-dependent correlation differences and must be measured and controlled",
      "C": "Any amount of motion makes resting-state data uninterpretable, so the analysis must be abandoned",
      "D": "The pattern is a diffusion artifact, and such artifacts cannot occur in functional data"
    },
    "answer": "B",
    "explanation": "Motion produces distance-dependent correlation changes that can mimic a group difference. Motion should be quantified, regressed or censored, and the groups matched before the pattern is attributed to biology. Strong local correlation does not prove greater local connectivity, and motion does not make the data uninterpretable.",
    "id": 233
  },
  {
    "domain": "advanced_mri",
    "chapter": 24,
    "question": "What defines a connector hub?",
    "options": {
      "A": "A node with high participation that links several different modules together",
      "B": "A node whose connections stay mostly among the other nodes inside its own module",
      "C": "The largest region in the atlas, which collects the most streamlines through size alone",
      "D": "Any node located along the midline of the brain, regardless of its connections"
    },
    "answer": "A",
    "explanation": "A connector hub has a high participation coefficient and links several modules. A provincial hub connects mainly within its own module, a node with the largest volume may appear central by size alone, and a node that lies on the midline is not a hub because of position.",
    "id": 234
  },
  {
    "domain": "advanced_mri",
    "chapter": 24,
    "question": "The first cortical functional gradient is best described as running between which poles?",
    "options": {
      "A": "From the frontal pole at the front of the brain to the occipital pole at the back",
      "B": "From the left hemisphere to the right hemisphere in a mirrored pattern across the midline",
      "C": "From cerebral cortex to cerebellar cortex across the posterior fossa and brainstem",
      "D": "From unimodal sensorimotor and visual cortex to transmodal default mode regions"
    },
    "answer": "D",
    "explanation": "The principal axis in the widely cited analysis separates unimodal sensorimotor and visual cortex from transmodal default mode regions. It is not a simple front-to-back or left-to-right map, and it does not divide cortex into cerebellar and cerebral components.",
    "id": 235
  },
  {
    "domain": "advanced_mri",
    "chapter": 24,
    "question": "A classifier of connectome data separates patients from controls with high accuracy in one dataset, but patients were scanned on a different scanner. What is the main concern?",
    "options": {
      "A": "The patients are too ill for a classifier, so it may not be used on them",
      "B": "A different scanner always makes any high accuracy more trustworthy and valid",
      "C": "The model may have learned scanner or site signatures, not disease biology",
      "D": "High accuracy in one dataset reliably proves the model will generalize elsewhere"
    },
    "answer": "C",
    "explanation": "Site and scanner signatures can allow a classifier to separate groups without learning anything about disease. External validation across sites and harmonization are needed. High accuracy in one dataset does not establish generalizability, and a difference in scanner is not a reason to discard the data unexamined.",
    "id": 236
  },
  {
    "domain": "advanced_mri",
    "chapter": 24,
    "question": "Which statement about lesion network mapping is most accurate?",
    "options": {
      "A": "It uses each patient's own tractogram to prove exactly which fibers were cut",
      "B": "It combines a normative connectome with lesion sites to generate hypotheses",
      "C": "It proves that a lesion causes a given symptom through one single network",
      "D": "It requires no lesion segmentation and no registration to any common space"
    },
    "answer": "B",
    "explanation": "The method uses a normative connectome from healthy subjects and lesion locations from patients to generate hypotheses about networks. It does not use the patient's own connectome, it cannot prove causation, and its results depend on segmentation and thresholds.",
    "id": 237
  },
  {
    "domain": "advanced_mri",
    "chapter": 24,
    "question": "A parcellation with 1,000 regions is replaced by one with 68 regions, and the reported degree values change. What is the best explanation?",
    "options": {
      "A": "Nodes depend on the parcellation, so degree and density do not compare across scales",
      "B": "The earlier data were wrong, so the scanner must have malfunctioned during that session",
      "C": "The patient's brain changed physically at the moment the parcel labels were replaced",
      "D": "Degree is a fixed anatomic property that never depends on how nodes are defined"
    },
    "answer": "A",
    "explanation": "Nodes are defined by the parcellation, so measures such as degree and density are not comparable across scales. The change does not show that the earlier data were wrong, that the brain changed, or that the scanner failed.",
    "id": 238
  },
  {
    "domain": "advanced_mri",
    "chapter": 24,
    "question": "What is a rich club?",
    "options": {
      "A": "A single large tract that carries most of the long fibers in the brain",
      "B": "Any group of nodes that happen to lie within the same lobe of the brain",
      "C": "The set of nodes that have the largest regional volumes in the atlas used",
      "D": "High-degree nodes interconnected more densely than a null model predicts"
    },
    "answer": "D",
    "explanation": "A rich club is a set of high-degree nodes that are more densely interconnected than chance would predict, tested against a null model. A set of nodes that are merely large, a single largest tract, or any group of nodes in the same lobe does not qualify.",
    "id": 239
  },
  {
    "domain": "advanced_mri",
    "chapter": 24,
    "question": "A normative model places a patient's cortical thickness in a posterior parietal region below the fifth centile. What is the safest reading?",
    "options": {
      "A": "A confirmed diagnosis of neurodegeneration in the posterior parietal region",
      "B": "Proof that the lesion itself caused the thinning through a known mechanism",
      "C": "A deviation from the reference needing checks for artifact and mismatch",
      "D": "Evidence that the rest of the cortex is normal and therefore needs no review"
    },
    "answer": "C",
    "explanation": "A low centile is a deviation from the reference population and may reflect disease, but it may also reflect scanner effects, age mismatch or segmentation error. It does not diagnose a disease and it does not establish a cause. A single region below a centile is also not evidence that the rest of the brain is normal.",
    "id": 240
  },
  {
    "domain": "advanced_mri",
    "chapter": 25,
    "question": "A patient has a left perisylvian glioma, and stimulation at an exposed site produces speech arrest while fMRI shows no activation there. Which statement is best?",
    "options": {
      "A": "Record both, since stimulation is closer to a causal test and fMRI can be falsely negative",
      "B": "Discard the stimulation result, because fMRI always reflects the true extent of language tissue",
      "C": "Conclude that stimulation is unreliable, because it disagrees with the functional MRI map",
      "D": "Treat the site as safe to resect, because the fMRI map shows no activation there"
    },
    "answer": "A",
    "explanation": "Stimulation is closer to a causal test, and the fMRI result may be a false negative from neurovascular uncoupling or a strict threshold. Both results should be recorded. The stimulation result does not prove that fMRI is always wrong, and absent activation does not prove that a site is safe to resect.",
    "id": 241
  },
  {
    "domain": "advanced_mri",
    "chapter": 25,
    "question": "After the dura is opened and cerebrospinal fluid drains, navigation images no longer match the exposed brain well. What is this phenomenon?",
    "options": {
      "A": "Echo-planar distortion, caused by field changes along the phase-encoding direction",
      "B": "Diffusion sequence failure, caused by gradient errors during acquisition of the diffusion volume",
      "C": "A physiologic change in language lateralization that occurs during surgery under anesthesia",
      "D": "Brain shift, a tissue displacement after craniotomy that reduces navigation accuracy"
    },
    "answer": "D",
    "explanation": "Brain shift is a displacement of tissue after craniotomy, drainage and resection, and it reduces the accuracy of the preoperative maps. It is not a distortion from echo-planar imaging, a failure of the diffusion sequence or a physiologic change in language lateralization.",
    "id": 242
  },
  {
    "domain": "advanced_mri",
    "chapter": 25,
    "question": "What is the main advantage of subcortical stimulation during resection?",
    "options": {
      "A": "It maps every critical pathway in the whole brain before the operation begins",
      "B": "It removes the possibility of a postoperative deficit from tract injury",
      "C": "It tests whether a pathway still carries function as the resection nears it",
      "D": "It replaces preoperative imaging, which then no longer needs to be reviewed"
    },
    "answer": "C",
    "explanation": "Stimulating white matter as the resection approaches a pathway tests whether it still carries function and allows adjustment of the limit. It does not replace imaging, does not eliminate the possibility of a deficit and does not map the whole brain in advance.",
    "id": 243
  },
  {
    "domain": "advanced_mri",
    "chapter": 25,
    "question": "Why can reduced vascular reactivity near a high-grade tumor lead to false reassurance on a language fMRI map?",
    "options": {
      "A": "Tumors always destroy all language tissue, so the absent signal reflects true loss",
      "B": "Neurons may work on while a blunted flow response leaves the signal weak or absent",
      "C": "A smoothing filter removes all signal from cortex lying within a centimeter of tumor",
      "D": "Language dominance moves to the opposite hemisphere whenever a map looks quiet"
    },
    "answer": "B",
    "explanation": "Neurons may be functioning while the blood flow response is blunted, so activation is weak or absent. Tumors do not always destroy language, signal is not removed by a smoothing filter, and dominance does not move to the opposite hemisphere because the map is quiet.",
    "id": 244
  },
  {
    "domain": "advanced_mri",
    "chapter": 25,
    "question": "Which finding on the sagittal image helps identify the central sulcus?",
    "options": {
      "A": "The cingulate marginal ramus reaching the medial margin behind the paracentral lobule",
      "B": "The calcarine fissure running forward to meet the parieto-occipital sulcus on the medial surface",
      "C": "The callosal sulcus lying along the upper surface of the corpus callosum",
      "D": "The collateral sulcus running along the inferior surface of the temporal lobe"
    },
    "answer": "A",
    "explanation": "The marginal ramus of the cingulate sulcus reaches the medial hemispheric margin just behind the paracentral lobule, which points toward the central sulcus. The calcarine fissure belongs to the occipital lobe, the callosal sulcus lies on the corpus callosum, and the collateral sulcus lies on the inferior surface of the temporal lobe.",
    "id": 245
  },
  {
    "domain": "advanced_mri",
    "chapter": 25,
    "question": "Which statement about the rule that about one milliampere of stimulation corresponds to one millimeter from the corticospinal tract is most accurate?",
    "options": {
      "A": "It is an exact physical law that holds for every patient and every stimulator",
      "B": "It applies identically to all pathways, so monitoring is unnecessary near the tract",
      "C": "It proves that a tract is intact whenever a response is evoked at low current",
      "D": "It is a rough approximation that varies with technique and tissue, not a guarantee"
    },
    "answer": "D",
    "explanation": "The relation is an approximation that varies with stimulation technique, tissue and individual, and it should not be treated as a guarantee. It is not an exact law, it does not apply identically to all pathways, and it does not remove the need for monitoring.",
    "id": 246
  },
  {
    "domain": "advanced_mri",
    "chapter": 25,
    "question": "A slow-growing low-grade glioma lies in the dominant frontal lobe, and the patient has no language deficit. What is the most reasonable explanation?",
    "options": {
      "A": "The lesion must lie in a region that has no language function of any kind",
      "B": "The absence of deficit proves that the tumor is benign and can be resected freely",
      "C": "Slow growth allows function to redistribute, so deficits may be absent",
      "D": "Language cannot reorganize, so the tumor must be located in the nondominant hemisphere"
    },
    "answer": "C",
    "explanation": "Slow growth allows redistribution of function over time. The lesion does not necessarily lie in a nonfunctional region, and absence of deficit does not exclude language tissue within or near the tumor. The tumor cannot be assumed to be benign from the absence of symptoms.",
    "id": 247
  },
  {
    "domain": "advanced_mri",
    "chapter": 25,
    "question": "A tractogram near a tumor shows a missing segment of the dorsal language pathway. What is the best interpretation?",
    "options": {
      "A": "The pathway has been destroyed and can therefore be resected without any added risk",
      "B": "Edema may stop tracking, so absent streamlines do not prove that fibers are gone",
      "C": "The whole bundle is absent from the patient, including its normal portion",
      "D": "The missing segment shows that language has moved to the opposite hemisphere"
    },
    "answer": "B",
    "explanation": "Edema and infiltration can stop tracking even when axons remain. The absence of streamlines is not proof of destruction, and it does not show that the pathway can be safely resected. A missing segment does not prove that the entire bundle is absent from the patient.",
    "id": 248
  },
  {
    "domain": "advanced_mri",
    "chapter": 25,
    "question": "Which finding most strongly favors a supplementary motor area syndrome after resection of a medial frontal tumor?",
    "options": {
      "A": "Temporary akinesia and reduced speech with preserved strength, recovering over weeks",
      "B": "Persistent flaccid paralysis of the contralateral arm with no sign of any recovery at all",
      "C": "Permanent aphasia with impaired comprehension and fluent but empty speech throughout follow-up",
      "D": "Immediate loss of vision in the contralateral visual field in both eyes"
    },
    "answer": "A",
    "explanation": "The syndrome typically involves temporary akinesia and reduced speech that recovers over weeks, with preserved strength when tested. Persistent flaccid paralysis suggests injury to the primary motor cortex or corticospinal tract, and permanent aphasia suggests injury to language areas.",
    "id": 249
  },
  {
    "domain": "advanced_mri",
    "chapter": 25,
    "question": "An awake patient counts and names pictures normally during resection near the temporal stem, but later has difficulty understanding long sentences. What does this show?",
    "options": {
      "A": "The mapping was performed incorrectly, because all language functions must always be preserved",
      "B": "Language function was fully intact, so the later deficit has no possible explanation",
      "C": "Surgery should be halted for every awake patient who is tested with these tasks",
      "D": "Mapping tests only the chosen tasks, so a deficit outside them can still occur"
    },
    "answer": "D",
    "explanation": "Mapping tests only the functions selected, so a deficit outside the tested tasks can occur. Normal counting and naming do not show that all language abilities are intact, and the later deficit does not mean the mapping was done incorrectly or that surgery should be halted for every patient.",
    "id": 250
  },
  {
    "domain": "clinical_translation",
    "chapter": 26,
    "question": "A patient has contralateral leg weakness, apathy and urinary urgency after a stroke. Which territory is most likely involved?",
    "options": {
      "A": "The middle cerebral artery, whose lateral convexity branches supply the face and hand cortex",
      "B": "The anterior cerebral artery, supplying the medial frontal cortex and paracentral lobule",
      "C": "The posterior cerebral artery, whose occipital branches supply primary visual cortex",
      "D": "The anterior choroidal artery, whose branches supply the posterior limb of the capsule"
    },
    "answer": "B",
    "explanation": "The paracentral lobule and medial frontal cortex supplied by the anterior cerebral artery represent the leg and frontal behavior. The middle cerebral territory would involve face and arm more than the leg, the posterior cerebral territory would produce visual deficits, and the anterior choroidal territory produces hemiparesis with hemianopia.",
    "id": 251
  },
  {
    "domain": "clinical_translation",
    "chapter": 26,
    "question": "A diffusion-bright lesion has a normal or high apparent diffusion coefficient on a scan taken ten days after symptom onset. What is the best interpretation?",
    "options": {
      "A": "Subacute infarction with pseudonormalized diffusion and T2 shine-through",
      "B": "Hyperacute infarction that began within the last few minutes before the scan",
      "C": "A tumor, because normal diffusion coefficient always excludes any ischemic cause",
      "D": "Artifact from the scanner, because infarcts never remain bright after one week"
    },
    "answer": "A",
    "explanation": "The apparent diffusion coefficient pseudonormalizes at about one to two weeks, and a bright diffusion image at that time can reflect T2 shine-through from a subacute infarct. It does not prove the infarct is hyperacute, it does not exclude infarction, and it is not evidence of a tumor.",
    "id": 252
  },
  {
    "domain": "clinical_translation",
    "chapter": 26,
    "question": "Which lesion pair best explains pure alexia without agraphia?",
    "options": {
      "A": "A left frontal opercular lesion together with a lesion of the head of the caudate",
      "B": "A right inferior parietal lesion together with a lesion in the genu of the capsule",
      "C": "A left angular gyrus lesion together with a lesion of the anterior corpus callosum",
      "D": "A left medial occipital lesion together with a lesion of the splenium"
    },
    "answer": "D",
    "explanation": "A left medial occipital lesion removes the right visual field, and a splenial lesion blocks callosal transfer from the intact right visual cortex to left language regions. A frontal operculum lesion produces nonfluent aphasia, a caudate lesion produces abulia, and a right parietal lesion produces neglect.",
    "id": 253
  },
  {
    "domain": "clinical_translation",
    "chapter": 26,
    "question": "Bilateral medial thalamic infarcts with vertical gaze impairment and fluctuating alertness most strongly suggest occlusion of what?",
    "options": {
      "A": "Occlusion of one anterior cerebral artery supplying the medial frontal lobe on one side",
      "B": "Occlusion of a lateral lenticulostriate branch supplying the putamen on one side of the brain",
      "C": "Occlusion of the thalamoperforating trunk, the artery of Percheron, feeding both thalami",
      "D": "Occlusion of one distal middle cerebral branch supplying the lateral convexity of the cortex"
    },
    "answer": "C",
    "explanation": "A single trunk can supply both paramedian thalami and the rostral midbrain, and its occlusion causes this pattern. Occlusion of an anterior cerebral artery causes medial frontal lesions, a lateral lenticulostriate branch causes a basal ganglia lacune, and occlusion of one middle cerebral branch affects the lateral convexity.",
    "id": 254
  },
  {
    "domain": "clinical_translation",
    "chapter": 26,
    "question": "A series of small bright lesions lies in a row in the deep white matter above the lateral ventricle after cardiac arrest. What is the most likely pattern?",
    "options": {
      "A": "A venous infarct from sagittal sinus thrombosis spanning several arterial territories",
      "B": "Internal border zone infarcts from low perfusion pressure in the deep white matter",
      "C": "A single lacune from occlusion of one lenticulostriate perforator within the putamen",
      "D": "Cortical border zone infarcts at the junction of the anterior and middle cerebral territories"
    },
    "answer": "B",
    "explanation": "Internal border zone infarcts follow low perfusion pressure and lie in the deep white matter between perforator and cortical medullary territories. A venous infarct crosses arterial territories, a lacune is a single deep lesion of a perforator, and a cortical border zone infarct lies at the cortical junction of territories.",
    "id": 255
  },
  {
    "domain": "clinical_translation",
    "chapter": 26,
    "question": "Which finding suggests venous rather than arterial infarction?",
    "options": {
      "A": "Bilateral parasagittal hemorrhagic lesions that cross arterial territories",
      "B": "A wedge-shaped cortical lesion limited to one division of the middle cerebral artery",
      "C": "A small pontine lacune with uniformly restricted diffusion in one perforator territory",
      "D": "A deep lesion in the posterior limb of the capsule in one lenticulostriate territory"
    },
    "answer": "A",
    "explanation": "A bilateral parasagittal hemorrhagic lesion that crosses arterial territories fits superior sagittal sinus occlusion. A lesion confined to one middle cerebral division, a small pontine lacune and a wedge-shaped cortical lesion with uniformly low apparent diffusion coefficient all fit arterial patterns.",
    "id": 256
  },
  {
    "domain": "clinical_translation",
    "chapter": 26,
    "question": "A patient has contralateral hemiparesis, hemisensory loss and homonymous hemianopia from a small deep infarct. Which artery is the best candidate?",
    "options": {
      "A": "The recurrent artery of Heubner, which supplies the caudate head and anterior capsule",
      "B": "A tuberothalamic perforator, which supplies the anterior thalamus and mammillothalamic tract",
      "C": "The basilar apex, which supplies the midbrain and the medial thalami together",
      "D": "The anterior choroidal artery, supplying the posterior capsule and optic tract"
    },
    "answer": "D",
    "explanation": "The anterior choroidal artery supplies the posterior limb of the internal capsule, parts of the optic tract and the lateral geniculate region. The recurrent artery of Heubner supplies the caudate head and anterior capsule, a posterior communicating perforator supplies the anterior thalamus, and the basilar apex supplies midbrain and thalamus.",
    "id": 257
  },
  {
    "domain": "clinical_translation",
    "chapter": 26,
    "question": "Why does a fetal-type posterior communicating artery matter in a carotid occlusion?",
    "options": {
      "A": "Carotid occlusion then infarcts the cerebellum because the carotid supplies the posterior fossa",
      "B": "The occipital lobe is always protected from carotid occlusion by its basilar supply",
      "C": "Carotid occlusion can then infarct the occipital cortex through the carotid supply",
      "D": "The anterior cerebral territory becomes a middle cerebral territory when the artery is fetal"
    },
    "answer": "C",
    "explanation": "When the posterior cerebral artery arises from the carotid system, carotid occlusion can infarct occipital cortex. It does not make the carotid supply the cerebellum, it does not protect the occipital lobe and it does not change the anterior cerebral territory.",
    "id": 258
  },
  {
    "domain": "clinical_translation",
    "chapter": 26,
    "question": "Which statement about using a diffusion lesion volume from an automated tool is most accurate?",
    "options": {
      "A": "It sets the treatment decision by itself, regardless of the examination and the images",
      "B": "It reflects lesion size and may include artifact, so it cannot settle treatment alone",
      "C": "It excludes small brainstem infarcts whenever the reported volume is very low on the scan",
      "D": "It stays the same on every scanner and software version used to produce the volume"
    },
    "answer": "B",
    "explanation": "Volume describes lesion size and may include artifact or miss small lesions, and clinical severity depends on location. A volume does not set a treatment decision alone, does not exclude a small brainstem infarct and is not independent of the scanner and software.",
    "id": 259
  },
  {
    "domain": "clinical_translation",
    "chapter": 26,
    "question": "A patient with a lateral medullary infarct has loss of pain and temperature on the left face and the right body. Which structures explain the pattern?",
    "options": {
      "A": "Ipsilateral descending trigeminal tract and contralateral spinothalamic tract involvement",
      "B": "The medial lemniscus carries pain and temperature from the right body to the left thalamus",
      "C": "The corticospinal tract carries pain and temperature, and its damage causes facial numbness",
      "D": "The medial longitudinal fasciculus carries pain and temperature from the face to the cortex"
    },
    "answer": "A",
    "explanation": "The descending trigeminal tract carries ipsilateral face pain and temperature, and the lateral spinothalamic tract carries contralateral body pain and temperature. The medial lemniscus carries touch and position, the corticospinal tract causes weakness and the medial longitudinal fasciculus affects eye movements.",
    "id": 260
  },
  {
    "domain": "clinical_translation",
    "chapter": 27,
    "question": "A patient has medically resistant temporal lobe seizures. A coronal T2 image shows a small left hippocampus with bright signal, flattened head digitations and an enlarged temporal horn. Which additional finding would most strengthen the diagnosis of long-standing sclerosis?",
    "options": {
      "A": "Swelling of the contralateral hippocampus with restricted diffusion on the same study",
      "B": "A tapering band of T2 signal running from cortex toward the ventricle",
      "C": "Atrophy of the ipsilateral fornix and mammillary body on sagittal and coronal images",
      "D": "Ring enhancement with surrounding edema in the adjacent temporal white matter"
    },
    "answer": "C",
    "explanation": "The fornix carries efferent fibers from the hippocampus to the mammillary body, so chronic hippocampal injury leaves a footprint in both. Swelling with restricted diffusion on the other side points to acute seizure injury or encephalitis. A tapering band toward the ventricle is the transmantle pattern of cortical dysplasia and not of sclerosis. Ring enhancement with edema suggests an abscess or tumor.",
    "id": 261
  },
  {
    "domain": "clinical_translation",
    "chapter": 27,
    "question": "A radiologist sees an apparently small right hippocampus on a routine axial study. The patient's head was visibly rotated, with unequal temporal horns. What is the best next step?",
    "options": {
      "A": "Report right mesial temporal sclerosis, because small size is the primary criterion",
      "B": "Repeat or reformat thin coronal images perpendicular to the hippocampal axis with symmetric positioning",
      "C": "Ignore the finding, because a rotated head always produces a false asymmetry",
      "D": "Increase the window width until the two structures appear equal in brightness"
    },
    "answer": "B",
    "explanation": "Rotation can create apparent asymmetry, but it can also coexist with real disease, so the finding is neither accepted nor dismissed. Proper angulation and symmetric reformatting allow volume, signal and internal architecture to be judged in true cross-section. Changing display windows alters appearance without adding information. Sclerosis is not diagnosed from size on a tilted axial image alone.",
    "id": 262
  },
  {
    "domain": "clinical_translation",
    "chapter": 27,
    "question": "A child with focal seizures has an MRI with a funnel-shaped band of fluid-attenuated hyperintensity extending from a thickened cortical patch through white matter to the lateral ventricle. Which diagnosis is most likely?",
    "options": {
      "A": "Focal cortical dysplasia with a transmantle sign, typical of the balloon-cell subtype",
      "B": "Periventricular nodular heterotopia lining the wall of the lateral ventricle",
      "C": "Open-lip schizencephaly with a gray-matter-lined cleft reaching the ventricle",
      "D": "Bilateral perisylvian polymicrogyria with an irregular gray-white junction on both sides"
    },
    "answer": "A",
    "explanation": "A tapering band pointing at the ventricle from a thickened cortical site is the classic transmantle appearance. Heterotopia consists of gray matter nodules that follow cortical signal on every sequence. Schizencephaly shows a cleft containing CSF lined by gray matter. Polymicrogyria shows an irregular, scalloped junction and usually a perisylvian distribution, without a funnel of signal.",
    "id": 263
  },
  {
    "domain": "clinical_translation",
    "chapter": 27,
    "question": "A woman has seizures and a band of gray matter lying beneath the cortex, separated from it by a thin layer of white matter, in both hemispheres. Which statement is most accurate?",
    "options": {
      "A": "The band is a tumor that should enhance after contrast administration",
      "B": "The band is a healed infarct and would follow CSF signal on all sequences",
      "C": "The band is a porencephalic cyst that connects with the ventricular system",
      "D": "The band is subcortical heterotopia and follows gray matter signal on every sequence"
    },
    "answer": "D",
    "explanation": "Heterotopic gray matter matches cortex on T1, T2 and fluid-attenuated images because it is made of neurons. A tumor would usually differ in signal and may enhance. An old infarct would be gliotic or cystic with signal closer to fluid. A porencephalic cyst contains fluid and does not form a symmetric band of gray matter. The female sex and bilateral band suggest a variant of the doublecortin gene.",
    "id": 264
  },
  {
    "domain": "clinical_translation",
    "chapter": 27,
    "question": "An infant's MRI at 5 months, during active myelination, is reported as normal despite continuing seizures. The seizure pattern remains focal. What is the most appropriate imaging plan?",
    "options": {
      "A": "Accept the normal result, because later imaging cannot add information",
      "B": "Add a contrast agent to the same sequences and repeat immediately",
      "C": "Repeat a dedicated epilepsy protocol after myelination has matured, often after about two years",
      "D": "Replace MRI with a computed tomography study of the head"
    },
    "answer": "C",
    "explanation": "Gray-white contrast is poor during early myelination, and subtle cortical dysplasia can be invisible until the contrast between cortex and white matter becomes adult-like. Repeating the same early study immediately adds little. Contrast does not reveal most dysplasia. Computed tomography has far lower soft tissue contrast and would add radiation without improving detection.",
    "id": 265
  },
  {
    "domain": "clinical_translation",
    "chapter": 27,
    "question": "A closed-lip cleft is suspected. Which finding best separates schizencephaly from a porencephalic cyst of vascular origin?",
    "options": {
      "A": "Presence of CSF signal within the lesion on every sequence",
      "B": "Gray matter lining the cleft from the pia to the ventricular surface",
      "C": "Association with a large region of encephalomalacia and surrounding gliosis",
      "D": "Absence of any connection between the cavity and the lateral ventricle"
    },
    "answer": "B",
    "explanation": "The lining of the cleft with gray matter, often polymicrogyric, reflects abnormal development and defines schizencephaly. Both entities can contain CSF-like signal, so fluid signal does not separate them. Encephalomalacia with gliosis suggests a destructive injury such as infarction. A porencephalic cavity may or may not communicate with the ventricle, so connection status alone does not decide the diagnosis.",
    "id": 266
  },
  {
    "domain": "clinical_translation",
    "chapter": 27,
    "question": "A volumetric tool reports a normal hippocampal asymmetry index in a patient whose epilepsy history strongly suggests hippocampal sclerosis. Both hippocampi look small and bright on thin coronal images. What explains this?",
    "options": {
      "A": "Bilateral disease, in which each side is abnormal and left-right asymmetry is small",
      "B": "A failure of the tool to segment cortex, which cannot affect hippocampal measures",
      "C": "Healthy brain, because a normal asymmetry index excludes sclerosis on either side",
      "D": "Excessive field strength, which always equalizes the volumes of paired structures"
    },
    "answer": "A",
    "explanation": "Asymmetry indices compare a structure with its twin, so symmetric disease can produce a normal value. The reader should compare each hippocampus with a normative reference and review the images. A normal index does not exclude sclerosis. Field strength does not equalize structures. Cortical segmentation problems are a separate matter and do not account for a near-zero asymmetry between two small hippocampi.",
    "id": 267
  },
  {
    "domain": "clinical_translation",
    "chapter": 27,
    "question": "Which statement best distinguishes the epileptogenic zone from the seizure onset zone?",
    "options": {
      "A": "They are two names for the same region, recorded on the same electrodes",
      "B": "The seizure onset zone is the region that generates interictal spikes only",
      "C": "The epileptogenic zone is always the visible MRI lesion, regardless of electrical data",
      "D": "The epileptogenic zone is the minimum region needed to abolish seizures, and is inferred after treatment"
    },
    "answer": "D",
    "explanation": "The epileptogenic zone is a conceptual region whose removal or disconnection is needed and sufficient for seizure freedom, so it is proven only by outcome. The seizure onset zone is where seizures are first recorded and can be broader or narrower. A visible lesion is a hypothesis about it, not a definition. Interictal spikes define the irritative zone, which is a distinct concept from the onset zone.",
    "id": 268
  },
  {
    "domain": "clinical_translation",
    "chapter": 27,
    "question": "A 6-year-old has epilepsy and an enlarged right cerebral hemisphere with thick cortex, abnormal white matter signal and a large lateral ventricle. A surgical team asks what the report must address before planning. What should be emphasized?",
    "options": {
      "A": "Whether the enlarged hemisphere enhances, which settles the genetic cause",
      "B": "Whether the cerebellum is symmetric, because it defines the extent of the lesion",
      "C": "Whether the opposite hemisphere is normal, since function depends on it after disconnection",
      "D": "Whether the pituitary gland is visible, because it predicts postoperative language"
    },
    "answer": "C",
    "explanation": "In hemimegalencephaly, hemispherectomy or disconnection leaves the child dependent on the other hemisphere, which may also have subtle abnormality. The cerebellum may be affected in some cases but does not define the extent. Enhancement does not identify the genetic cause, which is usually a somatic variant in a growth pathway. Pituitary visibility has no bearing on language outcome.",
    "id": 269
  },
  {
    "domain": "clinical_translation",
    "chapter": 27,
    "question": "A deep-learning detector highlights a small patch in the depth of a sulcus in a patient with temporal lobe epilepsy. The patch contains a prominent vein on susceptibility imaging. What is the best response?",
    "options": {
      "A": "Accept the patch as dysplasia and add it to the resection plan",
      "B": "Treat it as a candidate, review it in three planes, and recognize that a vein can mimic the feature",
      "C": "Delete the finding permanently and avoid reviewing similar regions",
      "D": "Raise the detector sensitivity until the patch becomes more prominent"
    },
    "answer": "B",
    "explanation": "Detectors respond to features such as thickness and junction contrast that a sulcal vein or partial volume can reproduce. A candidate is checked against raw images, other sequences and the electrical evidence before it influences surgery. Accepting it blindly risks an unnecessary resection. Dismissing every similar region discards a real aid. Raising sensitivity increases false positives without confirming anything.",
    "id": 270
  },
  {
    "domain": "clinical_translation",
    "chapter": 28,
    "question": "A sagittal fluid-attenuated image shows ovoid lesions along the undersurface of the corpus callosum, oriented perpendicular to the ventricular wall. What anatomic feature explains this orientation?",
    "options": {
      "A": "The fibers of the cingulum, which run parallel to the callosal surface",
      "B": "The ependymal lining of the ventricle, which secretes myelin-damaging factors",
      "C": "The perivascular spaces of the basal ganglia, which fan out beneath the callosum",
      "D": "The medullary veins, which run from deep white matter toward the ventricle"
    },
    "answer": "D",
    "explanation": "Inflammatory demyelination clusters around small veins that run perpendicular to the ventricular surface, producing the Dawson finger configuration. Cingulum fibers run along the callosum, which would give a parallel and not a perpendicular orientation. The ependyma does not secrete a demyelinating factor. Basal ganglia perivascular spaces lie in deep gray matter and do not explain callosal lesions.",
    "id": 271
  },
  {
    "domain": "clinical_translation",
    "chapter": 28,
    "question": "A mass in the frontal region shows a thin dark line between it and the cortex, buckled gray-white junction and finger-like white matter edema. Which interpretation is best?",
    "options": {
      "A": "Intra-axial infiltrating glioma, because edema spreads into the cortex",
      "B": "Acute infarction, because the edema follows a vascular territory",
      "C": "Extra-axial mass displacing the brain, with vasogenic edema in the adjacent white matter",
      "D": "Autoimmune encephalitis, because the signal respects the limbic system"
    },
    "answer": "C",
    "explanation": "A dural or CSF cleft with an inwardly buckled junction indicates an extra-axial lesion, and white matter edema that spares cortex is typical of vasogenic edema. An infiltrating glioma blurs the cortical ribbon rather than leaving a cleft. Infarct edema is cytotoxic and follows a territory with restricted diffusion. Limbic encephalitis would affect medial temporal structures rather than a convexity mass.",
    "id": 272
  },
  {
    "domain": "clinical_translation",
    "chapter": 28,
    "question": "A susceptibility-weighted image shows a thin dark line running through the center of a white matter lesion in two planes. What does this feature most suggest?",
    "options": {
      "A": "A cavernous malformation, because dark signal always means hemorrhage",
      "B": "A central vein, which favors an inflammatory demyelinating lesion over small-vessel disease",
      "C": "A paramagnetic rim lesion, which is a ring at the lesion edge",
      "D": "A calcification, which would appear dark on fluid-attenuated imaging only"
    },
    "answer": "B",
    "explanation": "A central linear dark structure in the lesion's core, seen in several planes, is a vein, and venous centering is more frequent in multiple sclerosis. A cavernous malformation has a popcorn core and a hemosiderin rim, not a thin central line. A paramagnetic rim lesion is a rim at the margin, not a central structure. Calcification would not be specific to fluid-attenuated imaging.",
    "id": 273
  },
  {
    "domain": "clinical_translation",
    "chapter": 28,
    "question": "Which finding would most strongly favor aquaporin-4 antibody disease over typical multiple sclerosis?",
    "options": {
      "A": "A swollen cord lesion extending over four vertebral segments, centrally located",
      "B": "Multiple small periventricular ovoid lesions perpendicular to the ventricles",
      "C": "A short peripheral dorsal cord lesion spanning one segment",
      "D": "Juxtacortical lesions involving U-fibers in both frontal lobes"
    },
    "answer": "A",
    "explanation": "Longitudinally extensive transverse myelitis involving three or more segments, central in the cord, is characteristic of the aquaporin-4 disorder. Perpendicular periventricular ovoid lesions and juxtacortical U-fiber lesions are typical of multiple sclerosis. A short, peripheral dorsal cord lesion is also typical of multiple sclerosis because those lesions are usually less than two segments long and eccentric.",
    "id": 274
  },
  {
    "domain": "clinical_translation",
    "chapter": 28,
    "question": "A febrile patient has swelling and diffusion restriction in the left medial temporal lobe and orbital frontal cortex, with the basal ganglia spared. What diagnosis is most likely?",
    "options": {
      "A": "Middle cerebral artery infarction involving the putamen and insula",
      "B": "Creutzfeldt-Jakob disease with symmetric caudate involvement",
      "C": "Progressive multifocal leukoencephalopathy involving subcortical U-fibers",
      "D": "Herpes simplex encephalitis involving limbic and orbitofrontal regions asymmetrically"
    },
    "answer": "D",
    "explanation": "Herpes simplex typically affects the medial temporal lobe, insula, cingulate and orbitofrontal cortex asymmetrically while sparing the basal ganglia. A middle cerebral infarct would involve deep gray structures. Creutzfeldt-Jakob disease is subacute and shows cortical ribboning and basal ganglia signal. Progressive multifocal leukoencephalopathy involves subcortical white matter in an immunosuppressed patient, without fever and swelling of the limbic cortex.",
    "id": 275
  },
  {
    "domain": "clinical_translation",
    "chapter": 28,
    "question": "A patient has falls and vertical gaze slowing. A midsagittal T1 image shows a thin midbrain with a relatively preserved pons. What is this sign called?",
    "options": {
      "A": "The hot cross bun sign, caused by pontine fiber degeneration",
      "B": "The swallow tail sign, caused by loss of nigral hyperintensity",
      "C": "The hummingbird sign, reflecting midbrain tegmental atrophy",
      "D": "The knife-edge sign, reflecting frontal gyral atrophy"
    },
    "answer": "C",
    "explanation": "Midbrain atrophy with a comparatively preserved pons gives the sagittal profile of a hummingbird, supporting progressive supranuclear palsy. The hot cross bun sign is a pontine T2 cruciform hyperintensity seen in multiple system atrophy. The swallow tail sign refers to nigrosome-1 on susceptibility imaging at high resolution. Knife-edge atrophy describes frontotemporal degeneration.",
    "id": 276
  },
  {
    "domain": "clinical_translation",
    "chapter": 28,
    "question": "A coronal rating of medial temporal atrophy is mild in an 82-year-old patient with memory loss. How should this be interpreted?",
    "options": {
      "A": "It excludes Alzheimer disease because severe atrophy is required for diagnosis",
      "B": "It is interpreted against age norms, and it supports but does not establish a diagnosis",
      "C": "It proves normal aging because older people never have temporal atrophy",
      "D": "It confirms frontotemporal degeneration because the temporal lobe is involved"
    },
    "answer": "B",
    "explanation": "Mild medial temporal atrophy occurs with aging and the same score means more in a younger patient. A single rating is supportive evidence and must be weighed against slice angle, clinical findings and biomarkers. Atrophy is not required to be severe, and aging does cause shrinkage. Frontotemporal degeneration has different regional patterns, mainly frontal and anterior temporal, and one structure does not define it.",
    "id": 277
  },
  {
    "domain": "clinical_translation",
    "chapter": 28,
    "question": "A patient has a pontine cruciform T2 hyperintensity, middle cerebellar peduncle signal and cerebellar atrophy. Which statement is most appropriate?",
    "options": {
      "A": "This is consistent with the cerebellar form of multiple system atrophy, though some ataxias can look similar",
      "B": "This is pathognomonic for Parkinson disease and excludes other diagnoses",
      "C": "This proves progressive supranuclear palsy because the pons is involved",
      "D": "This indicates a normal variant because the pons is symmetric"
    },
    "answer": "A",
    "explanation": "The hot cross bun sign with peduncle and cerebellar changes fits the cerebellar form of multiple system atrophy, but the sign is not exclusive. Parkinson disease usually has normal conventional MRI. Progressive supranuclear palsy is characterized by midbrain atrophy. A cruciform pontine signal with atrophy is not a normal variant.",
    "id": 278
  },
  {
    "domain": "clinical_translation",
    "chapter": 28,
    "question": "A tool reports a new T2 lesion between two scans, but the second scan used different slice thickness and head angle. What is the most appropriate response?",
    "options": {
      "A": "Report progression, because automated comparison is always more accurate than a reader",
      "B": "Discard both scans and require a new baseline for every patient",
      "C": "Increase the detection threshold until no lesions appear on the second scan",
      "D": "Review the images directly, consider acquisition differences, and state the limits of comparison"
    },
    "answer": "D",
    "explanation": "Differences in slice thickness, angle and contrast can create or hide an apparent new lesion, so the candidate must be reviewed on the raw images and the report must say how comparable the studies are. Automated change detection is not infallible. Discarding scans is excessive. Changing the threshold to remove lesions would hide true disease activity and has no scientific basis.",
    "id": 279
  },
  {
    "domain": "clinical_translation",
    "chapter": 28,
    "question": "A woman has bilateral optic neuritis with long segments of anterior optic nerve sheath enhancement and fluffy brainstem lesions. Which disorder best fits?",
    "options": {
      "A": "Typical relapsing multiple sclerosis with no antibody involvement",
      "B": "Neuromyelitis optica associated with aquaporin-4 antibodies at the area postrema",
      "C": "Myelin oligodendrocyte glycoprotein antibody disease with anterior optic nerve and brainstem lesions",
      "D": "Herpes simplex encephalitis with medial temporal involvement"
    },
    "answer": "C",
    "explanation": "Perineural sheath enhancement, anterior optic nerve involvement and poorly marginated brainstem lesions are common in the myelin oligodendrocyte glycoprotein disorder. Multiple sclerosis tends toward short, well-defined lesions. Aquaporin-4 disease favors the chiasm, area postrema and long central cord lesions. Herpes encephalitis involves limbic structures with fever and does not produce optic nerve sheath enhancement.",
    "id": 280
  },
  {
    "domain": "ai_mri",
    "chapter": 29,
    "question": "A department shortens a 3D T1 acquisition by undersampling k-space and using a learned reconstruction. What is the most important concern for neuroanatomical interpretation?",
    "options": {
      "A": "The network may hallucinate or suppress small structures that were not well represented in training",
      "B": "The scan will always have a lower signal-to-noise ratio than the standard version",
      "C": "The gray-white contrast will necessarily reverse in the temporal lobes",
      "D": "The head position will change because the acquisition is shorter"
    },
    "answer": "A",
    "explanation": "A learned prior fills in what is not measured, so it can invent plausible structure or treat a rare abnormality as noise. Signal-to-noise may be preserved or even improved by the denoising effect, so it is not the central concern. Contrast reversal in the temporal lobes is not an expected result. A shorter scan may reduce motion, but it does not change head position.",
    "id": 281
  },
  {
    "domain": "ai_mri",
    "chapter": 29,
    "question": "Parallel imaging at a high acceleration factor produces higher noise in deep brain structures than at the cortex. What explains this?",
    "options": {
      "A": "The cortex has a longer T1 than the thalamus, which lowers its signal",
      "B": "The skull attenuates radiofrequency energy more strongly over the cortex",
      "C": "Cortical neurons produce a stronger signal than deep gray matter neurons",
      "D": "The geometry factor is greatest where coil sensitivities overlap, often near the center"
    },
    "answer": "D",
    "explanation": "Unwrapping aliased signal amplifies noise most where the coil elements give similar information, and the central brain is farther from every element. T1 differences do not explain a geometry-dependent pattern. Skull attenuation is not the main mechanism. Neurons do not generate the MRI signal directly; it comes from water protons, and this noise gradient is a property of the coil array.",
    "id": 282
  },
  {
    "domain": "ai_mri",
    "chapter": 29,
    "question": "A super-resolution network produces a sharper image of the hippocampal head from a thick-slice acquisition. How should the reader treat the new detail?",
    "options": {
      "A": "As measured anatomy, because the output has finer pixels",
      "B": "As evidence that the original acquisition was unnecessary",
      "C": "As plausible detail that may not reflect the patient and needs task-specific validation",
      "D": "As equivalent to a true high-resolution acquisition at the same field strength"
    },
    "answer": "C",
    "explanation": "Finer pixels do not mean more measurement; a learned network adds detail based on training examples, which may or may not match the patient. It does not make the original acquisition unnecessary. It is not equivalent to a true high-resolution scan, since the information was not collected. Validation for the specific task, such as judging internal architecture, is needed.",
    "id": 283
  },
  {
    "domain": "ai_mri",
    "chapter": 29,
    "question": "A deformable registration maps a postoperative brain with a resection cavity onto a template. What is the main risk?",
    "options": {
      "A": "The template will lose its labels permanently after one registration",
      "B": "The algorithm may stretch or shrink normal tissue to compensate for missing correspondence at the cavity",
      "C": "The rigid transformation will rotate the head into an impossible position",
      "D": "The image intensities will automatically reverse between gray and white matter"
    },
    "answer": "B",
    "explanation": "Where tissue is absent, no true point-to-point correspondence exists, so a flexible algorithm may distort neighboring structures to force a match. Templates are not damaged by use. A rigid step does not create impossible rotation. Intensity reversal is not a feature of registration. Cost-function masking of the cavity is one way to reduce the problem.",
    "id": 284
  },
  {
    "domain": "ai_mri",
    "chapter": 29,
    "question": "Two segmentation pipelines return hippocampal volumes that differ by about 8 percent in the same healthy subject, with high repeatability within each. What is the best interpretation?",
    "options": {
      "A": "The pipelines use different boundary conventions, so values are not interchangeable",
      "B": "The difference is random noise that will average out in any single scan",
      "C": "One pipeline must be wrong because the true volume has a single value",
      "D": "The subject's hippocampus changed shape between the two analyses"
    },
    "answer": "A",
    "explanation": "Definitions of the tail, the uncal portion and the amygdala boundary differ among methods, creating a systematic offset that repeatability does not reveal. Neither pipeline need be wrong in a simple sense. A reproducible offset is not random noise. The same image analyzed twice does not change shape. Cross-method values should not be mixed without validation.",
    "id": 285
  },
  {
    "domain": "ai_mri",
    "chapter": 29,
    "question": "A normative chart places a child's cortical thickness at the 8th percentile. Which fact most limits the use of this result?",
    "options": {
      "A": "The measurement is made in millimeters",
      "B": "A percentile near the lower range is always diagnostic of disease",
      "C": "The software displays the value in color",
      "D": "The reference sample may not match the patient's age, scanner or method"
    },
    "answer": "D",
    "explanation": "A percentile reflects comparison with a particular reference population, so mismatch in age range, scanner, sequence or segmentation method can make it misleading. A low percentile is expected in a meaningful fraction of healthy people and is not diagnostic alone. Units of measurement and color display do not limit validity.",
    "id": 286
  },
  {
    "domain": "ai_mri",
    "chapter": 29,
    "question": "A hospital upgrades its scanner software and reconstruction settings. Why should longitudinal volumetry be interpreted cautiously across the change?",
    "options": {
      "A": "Patients are always more motionless after an upgrade",
      "B": "The upgrade doubles the normal brain volume",
      "C": "The change may alter measured volumes independent of any change in the brain",
      "D": "The normative database is deleted automatically after an upgrade"
    },
    "answer": "C",
    "explanation": "Changes in reconstruction, contrast or gradient correction can shift measured volumes and cortical thickness by amounts comparable with real change, so the upgrade may be measured along with the brain. Upgrades do not control patient motion or double volume. Normative databases are not deleted. A bridging sample or a repeat on the same system helps separate the two.",
    "id": 287
  },
  {
    "domain": "ai_mri",
    "chapter": 29,
    "question": "A tool reports a hippocampal Dice overlap of 0.88 with expert labels in a healthy cohort. Which conclusion is best supported?",
    "options": {
      "A": "The tool is accurate in patients with severe atrophy and malformations",
      "B": "The tool performs well for typical anatomy, but performance in the target population still needs testing",
      "C": "The tool eliminates the need for visual inspection of the outline",
      "D": "The tool is clinically validated for epilepsy surgery planning"
    },
    "answer": "B",
    "explanation": "A high overlap in healthy subjects shows the tool works for typical anatomy and that label definitions agree, but pathology can alter boundaries, contrast and shape. Visual review remains necessary, as outlines can fail locally even when average overlap is high. Validation for surgical planning requires outcome-related testing in the relevant patients.",
    "id": 288
  },
  {
    "domain": "ai_mri",
    "chapter": 29,
    "question": "A synthetic fluid-attenuated image computed from quantitative maps looks different from an acquired FLAIR image near the ventricles. What is the best response?",
    "options": {
      "A": "Recognize that the synthetic image is a calculation with its own artifacts and compare it with an acquired image when a subtle finding matters",
      "B": "Treat the difference as a sign of disease in the periventricular white matter",
      "C": "Assume the acquired image is wrong because the synthetic one is smoother",
      "D": "Remove the ventricles from the analysis to avoid the discrepancy"
    },
    "answer": "A",
    "explanation": "Synthetic contrasts depend on the accuracy of the underlying maps, and CSF and flow near the ventricles are known weak points, so the difference may reflect the method and not pathology. Smoothness does not signify correctness. Deleting the region would remove the area of concern from view. An acquired sequence is the safer reference for questions about small periventricular lesions.",
    "id": 289
  },
  {
    "domain": "ai_mri",
    "chapter": 29,
    "question": "Which practice best makes an automated volume reproducible over several years?",
    "options": {
      "A": "Using whichever software is newest at each visit",
      "B": "Reporting only the final number without method details to avoid confusion",
      "C": "Comparing percentiles across different reference databases without adjustment",
      "D": "Recording software, versions, reconstruction, reference and review, and treating changes as new measurement systems"
    },
    "answer": "D",
    "explanation": "Reproducibility depends on knowing exactly what produced a number and holding it constant or bridging a change with a comparison sample. Using the newest software each time introduces unquantified method drift. Omitting method details prevents later users from judging comparability. Percentiles from different references are not directly comparable.",
    "id": 290
  },
  {
    "domain": "ai_mri",
    "chapter": 30,
    "question": "A triage algorithm has a sensitivity of 90 percent and a specificity of 90 percent for acute infarct. Infarct is present in 1 percent of the studies it will screen. What is the most accurate expectation?",
    "options": {
      "A": "Nearly every flagged study will contain an infarct, because both values are high",
      "B": "Most flagged studies will be false positives, because prevalence is low",
      "C": "The tool will miss no infarcts, because specificity is high",
      "D": "The tool's predictive values will be identical to those in an emergency department"
    },
    "answer": "B",
    "explanation": "With a rare target, even a small false-positive rate applied to a large number of normal studies produces more false flags than true ones, so positive predictive value is low. Sensitivity of 90 percent means roughly one in ten infarcts is missed. Specificity does not govern misses. Predictive values change with prevalence, so a high-prevalence emergency setting would give a different result.",
    "id": 291
  },
  {
    "domain": "ai_mri",
    "chapter": 30,
    "question": "A drafted impression for a brain MRI states a left frontal lesion, but the images show the lesion in the right frontal lobe. What is the best response?",
    "options": {
      "A": "Correct the report from the images, log the error and review the tool's recent drafts",
      "B": "Leave the sentence, since the tool's draft is accurate in most reports",
      "C": "Delete the impression and rely on the findings section alone",
      "D": "Ask the patient which side feels abnormal and amend accordingly"
    },
    "answer": "A",
    "explanation": "Laterality is a high-consequence error, and the reader is accountable for the signed report, so the statement must be corrected from the source images. The error should be logged and recent drafts reviewed to see whether it is isolated. A mostly accurate tool still produces harmful mistakes. Deleting the impression removes useful content. Symptoms do not determine imaging side.",
    "id": 292
  },
  {
    "domain": "ai_mri",
    "chapter": 30,
    "question": "A vendor states that a foundation model for brain MRI can perform many tasks and therefore needs no local testing. Which response is most appropriate?",
    "options": {
      "A": "Accept the claim, because generality implies reliability on every protocol",
      "B": "Test only the task with the highest accuracy in the vendor's brochure",
      "C": "Run the model without monitoring, since a large training set prevents drift",
      "D": "Define the specific task and intended use, then validate and monitor it locally"
    },
    "answer": "D",
    "explanation": "A model that is general in principle is still reliable only for tasks, populations and protocols on which it has been tested, and shortcuts in the training data can cause failures. Testing only the best-looking task leaves the actual use unevaluated. A large training set does not prevent shift or drift. Local validation and monitoring are required for each deployed function.",
    "id": 293
  },
  {
    "domain": "ai_mri",
    "chapter": 30,
    "question": "A department's stroke triage tool performs well for two years. After a scanner software upgrade, the flag rate falls by half and readers override it more often. Which term best describes the likely problem?",
    "options": {
      "A": "Prior probability shift caused by a sudden fall in stroke incidence",
      "B": "Selection bias introduced by the original training set",
      "C": "Covariate shift in the input images, which needs investigation and revalidation",
      "D": "Overfitting to the radiologists who read the cases"
    },
    "answer": "C",
    "explanation": "A change in image characteristics after a scanner update is a change in the input distribution, and the fall in flags and rise in overrides signal that the tool's behavior changed. A sudden halving of true stroke incidence is unlikely. Selection bias in the original training set would have been present from the start. Overfitting to readers does not explain a change that follows a hardware event.",
    "id": 294
  },
  {
    "domain": "ai_mri",
    "chapter": 30,
    "question": "Which statement best describes the meaning of regulatory clearance for an imaging algorithm?",
    "options": {
      "A": "It guarantees accurate performance on every scanner and patient population",
      "B": "It states that a regulator reviewed evidence for a defined intended use",
      "C": "It removes the need for local validation and monitoring",
      "D": "It certifies that the algorithm will never change after release"
    },
    "answer": "B",
    "explanation": "Clearance relates to evidence for a stated intended use and does not extend to settings, populations or scanners outside what was reviewed. It does not replace local validation or monitoring, and updates may occur, with some regimes allowing pre-specified change plans. Departments should check the intended use statement and the update policy.",
    "id": 295
  },
  {
    "domain": "ai_mri",
    "chapter": 30,
    "question": "A segmentation tool's reported accuracy is high overall, but sample sizes for children and for people over 85 are small. What is the best action?",
    "options": {
      "A": "State that subgroup performance is unmeasured, and use extra caution or restrict use in those groups",
      "B": "Assume performance is equal across ages because the average is high",
      "C": "Exclude the tool from all adult patients to be safe",
      "D": "Increase the number of decimal places in the reported volumes"
    },
    "answer": "A",
    "explanation": "Average performance can mask poor performance in groups that are scarce in the data. Honest reporting acknowledges the gap and limits reliance in those patients until they are evaluated. Assuming equality is unsupported. Excluding all adults discards a tool that may work well for them. Adding decimals gives false precision.",
    "id": 296
  },
  {
    "domain": "ai_mri",
    "chapter": 30,
    "question": "A research group wants to share three-dimensional T1-weighted head scans from patients with names removed from the file headers. What is the remaining privacy concern?",
    "options": {
      "A": "None, because anonymous filenames fully protect identity",
      "B": "The scan contains only gray-white contrast and no identifying shape",
      "C": "Magnetic fields leave a unique fingerprint in each scanner room",
      "D": "The surface of the face can be reconstructed and potentially matched to photographs"
    },
    "answer": "D",
    "explanation": "A volumetric head scan includes the soft tissue of the face, which can be rendered in three dimensions and matched with images, so header cleaning alone is insufficient. Defacing or other protections should be applied and validated for the planned analysis. The scan contains much more than contrast. Scanner room fingerprints do not apply here.",
    "id": 297
  },
  {
    "domain": "ai_mri",
    "chapter": 30,
    "question": "Which monitoring measure would best signal that a deployed algorithm is drifting?",
    "options": {
      "A": "The number of pages in the vendor's manual",
      "B": "The color scheme of the overlay on the viewer",
      "C": "A sustained change in flag rate and override rate, with sampled studies checked against reference reading",
      "D": "The fraction of studies that arrive on the worklist after midnight"
    },
    "answer": "C",
    "explanation": "Drift is detected by tracking outputs and reader responses and confirming with sampled reference reading. The length of a manual and the overlay color say nothing about performance. Studies arriving after midnight may reflect staffing patterns and are not a direct signal, though the input mix of scanners and times can be a useful secondary monitor.",
    "id": 298
  },
  {
    "domain": "ai_mri",
    "chapter": 30,
    "question": "A reader tends to accept an algorithm's negative result and does not scan the unflagged remainder of a study. Which concept describes this?",
    "options": {
      "A": "Concept shift",
      "B": "Automation bias",
      "C": "Spectrum effect",
      "D": "Covariate shift"
    },
    "answer": "B",
    "explanation": "Automation bias is the human tendency to defer to a machine's suggestion, including its silence. Concept shift refers to a change in the relationship between image and label. Spectrum effect describes performance inflated by evaluating only clear-cut cases. Covariate shift is a change in the input distribution. The other terms concern data and evaluation, whereas this behavior concerns the human reader.",
    "id": 299
  },
  {
    "domain": "ai_mri",
    "chapter": 30,
    "question": "A vendor states that its model improves itself monthly using customer data. Which condition should a department request before agreeing?",
    "options": {
      "A": "Advance notice of each version change, revalidation before use, and a clear data use agreement",
      "B": "No notice, because updates are beneficial by definition",
      "C": "A promise that no update will ever alter any output",
      "D": "Permission for the vendor to use patient names for marketing"
    },
    "answer": "A",
    "explanation": "Each update changes the measurement system and may alter behavior, so the department needs notice, revalidation and clarity on data use, retention and training. Assuming updates are always beneficial ignores regressions. A promise that outputs never change would defeat the purpose of updating. Marketing use of patient identifiers is improper.",
    "id": 300
  }
];
