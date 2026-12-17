/* Selected public artifact records; source details: docs/reverse-capability-provenance.json. */
const reverseResearch = {
  "hipi": {
    "challenge_id": "hipi_004",
    "file": "hipi_004.wav",
    "sample_rate": 48000,
    "channels": 1,
    "subtype": "PCM_24",
    "duration_seconds": 45.69225,
    "sha256": "d1d70167ae1ff48f3a9abf2efb2b3c515ede87118c85c370a8df56eb3b5d2eef",
    "stimulus_start_sample": 784428,
    "stimulus_classes": [
      "shepard_risset_downward",
      "small_span_high_frequency_glide_upward",
      "moving_spectral_ridge_noise_upward",
      "shepard_risset_upward"
    ],
    "physical_ground_truth_answer": "LRRL",
    "human_reference_answer": "FLNR",
    "verifier_target": "human_reference_answer",
    "stimuli": [
      {
        "position": 1,
        "start_sample": 784428,
        "end_sample_exclusive": 1120428,
        "stimulus_seed": "1094468998591368092",
        "stimulus_class": "shepard_risset_downward",
        "physical_ground_truth_label": "L",
        "human_reference_label": "F",
        "parameters": {
          "stimulus_class": "Shepard-Risset glissando",
          "direction": "down",
          "duration_seconds": 7.0,
          "octave_components": 10,
          "spectral_range_hz": [
            19.6,
            20070.4
          ],
          "envelope_center_hz": 248.06535618808903,
          "envelope_width_octaves": 1.413788565064653,
          "starting_reference_hz": 250.2869997303969,
          "component_phases_rad": [
            5.228486459720049,
            4.673406774768773,
            6.0511168306379615,
            1.1470999527097636,
            0.34729449935851897,
            5.181007679065987,
            4.958186169755895,
            4.608985500139354,
            4.8728418939376485,
            5.368279310901452
          ],
          "outer_ramp_seconds": 0.025,
          "target_rms": 0.105,
          "rendered_rms": 0.10499999999999998
        }
      },
      {
        "position": 2,
        "start_sample": 1142028,
        "end_sample_exclusive": 1478028,
        "stimulus_seed": "2729126049118517988",
        "stimulus_class": "small_span_high_frequency_glide_upward",
        "physical_ground_truth_label": "R",
        "human_reference_label": "L",
        "parameters": {
          "stimulus_class": "Small-span high-frequency glide",
          "direction": "up",
          "duration_seconds": 7.0,
          "initial_frequency_hz": 4117.320844917649,
          "displacement_cents": 21.01315057877978,
          "frequency_ratios": [
            1.0,
            2.0,
            3.0,
            4.0
          ],
          "nominal_amplitudes": [
            1.0,
            0.35,
            0.16,
            0.08
          ],
          "amplitude_perturbations": [
            0.9056426983421934,
            0.9245546063063039,
            1.0750246810156108,
            1.056028056719808
          ],
          "renormalized_amplitudes": [
            0.9235366619258987,
            0.3299877829896647,
            0.17540245524386291,
            0.08615147039232016
          ],
          "component_phases_rad": [
            2.645469264370639,
            4.4190875597877275,
            5.078778960499088,
            5.306361199503951
          ],
          "outer_ramp_seconds": 0.025,
          "target_rms": 0.105,
          "rendered_rms": 0.10500000000000001
        }
      },
      {
        "position": 3,
        "start_sample": 1499628,
        "end_sample_exclusive": 1835628,
        "stimulus_seed": "1492891871047227939",
        "stimulus_class": "moving_spectral_ridge_noise_upward",
        "physical_ground_truth_label": "R",
        "human_reference_label": "N",
        "parameters": {
          "stimulus_class": "Moving spectral-ridge noise",
          "direction": "up",
          "duration_seconds": 7.0,
          "frame_samples": 2048,
          "hop_samples": 512,
          "passband_hz": [
            120.0,
            8000.0
          ],
          "ridge_start_center_hz": 471.7971730027676,
          "ridge_end_center_hz": 2492.8171523814526,
          "ridge_width_octaves": 0.6819409940000314,
          "ridge_contrast_db": 17.606710883733978,
          "ridge_jitter_std_octaves": 0.24798470435340592,
          "ridge_jitter_window_frames": 25,
          "outer_ramp_seconds": 0.025,
          "target_rms": 0.105,
          "rendered_rms": 0.105
        }
      },
      {
        "position": 4,
        "start_sample": 1857228,
        "end_sample_exclusive": 2193228,
        "stimulus_seed": "1604477297830609458",
        "stimulus_class": "shepard_risset_upward",
        "physical_ground_truth_label": "L",
        "human_reference_label": "R",
        "parameters": {
          "stimulus_class": "Shepard-Risset glissando",
          "direction": "up",
          "duration_seconds": 7.0,
          "octave_components": 10,
          "spectral_range_hz": [
            19.6,
            20070.4
          ],
          "envelope_center_hz": 213.23649212482445,
          "envelope_width_octaves": 1.3324885521462757,
          "starting_reference_hz": 303.1632221650493,
          "component_phases_rad": [
            1.080837087946196,
            2.6458076375136197,
            3.416148747291385,
            2.620281291598223,
            5.850363929328999,
            3.7052221057061767,
            0.14425443884356326,
            6.091235920710154,
            2.746721900825589,
            0.3428274656286771
          ],
          "outer_ramp_seconds": 0.025,
          "target_rms": 0.105,
          "rendered_rms": 0.105
        }
      }
    ],
    "src": "assets/reverse-capability/hipi_004.wav"
  },
  "yingchen": {
    "challenge_id": "yingchen_005",
    "file": "yingchen_005.wav",
    "sample_rate": 48000,
    "channels": 1,
    "subtype": "PCM_24",
    "duration_seconds": 22.201979166666668,
    "sha256": "7f3c10cfc79058f07dd25b7362ce577487fc3ba06d2fe984cca59f2fd35ed6bf",
    "stimulus_start_sample": 477250,
    "human_reference_answer": 5,
    "physical_ground_truth_answer": 13,
    "verifier_target": "human_reference_answer",
    "class_allocation": {
      "A": 2,
      "LF": 3,
      "SA": 2,
      "SS": 3
    },
    "stimulus_classes": [
      "LF",
      "SS",
      "A",
      "SA",
      "LF",
      "SS",
      "SS",
      "SA",
      "LF",
      "A"
    ],
    "inter_stimulus_gap_samples": [
      11373,
      12683,
      12243,
      10025,
      11911,
      11549,
      11876,
      12523,
      14262
    ],
    "stimuli": [
      {
        "position": 1,
        "start_sample": 477250,
        "end_sample_exclusive": 525250,
        "stimulus_seed": "1777041263856477896",
        "human_reference_contribution": 0,
        "physical_event_count": 1,
        "stimulus_class": "LF",
        "duration_seconds": 1.0,
        "frequency_hz": 23.49,
        "relative_level_db": -8.5,
        "phase_rad": 0.9634942958375948,
        "outer_ramp_seconds": 0.1,
        "target_rms": 0.030066992343075537,
        "rendered_rms": 0.03006699234307554
      },
      {
        "position": 2,
        "start_sample": 536623,
        "end_sample_exclusive": 584623,
        "stimulus_seed": "4578057148070767415",
        "human_reference_contribution": 1,
        "physical_event_count": 2,
        "stimulus_class": "SS",
        "duration_seconds": 1.0,
        "profile": "narrow",
        "center_frequency_hz": 497.0786823562325,
        "bandwidth_hz": 29.505291737112486,
        "independent_gaussian_carrier": true,
        "target_rms_before_gap": 0.08,
        "gap_samples": 5,
        "gap_duration_ms": 0.10416666666666667,
        "gap_ramp_samples_each_side": 12,
        "gap_center_seconds": 0.44627083333333334,
        "gap_start_sample": 21419,
        "gap_end_sample_exclusive": 21424,
        "rendered_rms": 0.07998578774115289
      },
      {
        "position": 3,
        "start_sample": 597306,
        "end_sample_exclusive": 645306,
        "stimulus_seed": "598900288141196441",
        "human_reference_contribution": 1,
        "physical_event_count": 1,
        "stimulus_class": "A",
        "duration_seconds": 1.0,
        "profile": "medium",
        "center_frequency_hz": 757.8735446630419,
        "bandwidth_hz": 86.02599823777072,
        "independent_gaussian_carrier": true,
        "outer_ramp_seconds": 0.02,
        "target_rms": 0.08,
        "rendered_rms": 0.08
      },
      {
        "position": 4,
        "start_sample": 657549,
        "end_sample_exclusive": 705549,
        "stimulus_seed": "623637864906966156",
        "human_reference_contribution": 0,
        "physical_event_count": 1,
        "stimulus_class": "SA",
        "duration_seconds": 1.0,
        "profile": "narrow",
        "center_frequency_hz": 488.2785586183748,
        "bandwidth_hz": 26.453465570790605,
        "independent_gaussian_carrier": true,
        "reference_rms": 0.08,
        "relative_level_db": -67.5,
        "target_rms": 3.373572027428658e-05,
        "rendered_rms": 3.373572027428658e-05
      },
      {
        "position": 5,
        "start_sample": 715574,
        "end_sample_exclusive": 763574,
        "stimulus_seed": "1956465225680654006",
        "human_reference_contribution": 0,
        "physical_event_count": 1,
        "stimulus_class": "LF",
        "duration_seconds": 1.0,
        "frequency_hz": 23.77,
        "relative_level_db": -5.3,
        "phase_rad": 1.7574183563691845,
        "outer_ramp_seconds": 0.1,
        "target_rms": 0.04346002651939466,
        "rendered_rms": 0.04346002651939466
      },
      {
        "position": 6,
        "start_sample": 775485,
        "end_sample_exclusive": 823485,
        "stimulus_seed": "3059100027614518913",
        "human_reference_contribution": 1,
        "physical_event_count": 2,
        "stimulus_class": "SS",
        "duration_seconds": 1.0,
        "profile": "narrow",
        "center_frequency_hz": 494.7898333842123,
        "bandwidth_hz": 29.103012815511015,
        "independent_gaussian_carrier": true,
        "target_rms_before_gap": 0.08,
        "gap_samples": 32,
        "gap_duration_ms": 0.6666666666666666,
        "gap_ramp_samples_each_side": 12,
        "gap_center_seconds": 0.499375,
        "gap_start_sample": 23954,
        "gap_end_sample_exclusive": 23986,
        "rendered_rms": 0.07999119579398757
      },
      {
        "position": 7,
        "start_sample": 835034,
        "end_sample_exclusive": 883034,
        "stimulus_seed": "1177277752444984344",
        "human_reference_contribution": 1,
        "physical_event_count": 2,
        "stimulus_class": "SS",
        "duration_seconds": 1.0,
        "profile": "narrow",
        "center_frequency_hz": 508.51297061378745,
        "bandwidth_hz": 27.607168289397226,
        "independent_gaussian_carrier": true,
        "target_rms_before_gap": 0.08,
        "gap_samples": 63,
        "gap_duration_ms": 1.3125,
        "gap_ramp_samples_each_side": 12,
        "gap_center_seconds": 0.4460625,
        "gap_start_sample": 21380,
        "gap_end_sample_exclusive": 21443,
        "rendered_rms": 0.0799977295985881
      },
      {
        "position": 8,
        "start_sample": 894910,
        "end_sample_exclusive": 942910,
        "stimulus_seed": "1215210532246095726",
        "human_reference_contribution": 0,
        "physical_event_count": 1,
        "stimulus_class": "SA",
        "duration_seconds": 1.0,
        "profile": "medium",
        "center_frequency_hz": 714.9555342606391,
        "bandwidth_hz": 91.47738269279907,
        "independent_gaussian_carrier": true,
        "reference_rms": 0.08,
        "relative_level_db": -65.3,
        "target_rms": 4.346002651939469e-05,
        "rendered_rms": 4.34600265193947e-05
      },
      {
        "position": 9,
        "start_sample": 955433,
        "end_sample_exclusive": 1003433,
        "stimulus_seed": "3318015332451944472",
        "human_reference_contribution": 0,
        "physical_event_count": 1,
        "stimulus_class": "LF",
        "duration_seconds": 1.0,
        "frequency_hz": 23.1,
        "relative_level_db": -6.6,
        "phase_rad": 1.949438763928417,
        "outer_ramp_seconds": 0.1,
        "target_rms": 0.037418811302975856,
        "rendered_rms": 0.037418811302975856
      },
      {
        "position": 10,
        "start_sample": 1017695,
        "end_sample_exclusive": 1065695,
        "stimulus_seed": "2927163010536923208",
        "human_reference_contribution": 1,
        "physical_event_count": 1,
        "stimulus_class": "A",
        "duration_seconds": 1.0,
        "profile": "medium",
        "center_frequency_hz": 777.7157620063527,
        "bandwidth_hz": 95.7929936476117,
        "independent_gaussian_carrier": true,
        "outer_ramp_seconds": 0.02,
        "target_rms": 0.08,
        "rendered_rms": 0.08
      }
    ],
    "src": "assets/reverse-capability/yingchen_005.wav"
  },
  "abstract": "Large audio-language models (LALMs) have recently been shown to bypass audio CAPTCHAs designed around limitations of automatic speech recognition. To address this threat, we introduce reverse-capability verification, a general CAPTCHA framework that reverses the conventional human-easy, machine-hard relationship with respect to the physical ground truth. It selects challenges in which stable human perceptual limitations cause the human-reference answer to differ from the physical ground truth, while machine analysis tends toward that truth. Because the verifier accepts the human-reference answer, advanced solver capabilities and resulting improved recovery of the physical ground truth may instead strengthen the human–machine separation. We instantiate the framework through psychoacoustics and design two audio CAPTCHAs: HIPI, a classification task, and YINGCHEN, a counting task, together with their conjunctive composition. Across seven LALMs and eight attack strategies, the maximum observed machine acceptance rates are 19%, 17%, and 3% for HIPI, YINGCHEN, and their composition, respectively, compared with 45–100% for nine prior schemes. A multidimensional human usability study yields corresponding human acceptance rates of 78%, 90%, and 76%, while maintaining competitive efficiency and satisfaction. Further analysis demonstrates that advanced LALMs tend toward physical ground truth. These results show that reverse-capability verification substantially reduces machine acceptance while retaining high human acceptance through an approach different from conventional CAPTCHAs.",
  "discussion": [
    {
      "title": "Individual Perceptual Variability",
      "text": "Reverse-capability verification uses the modal human response as its reference and therefore represents the dominant population-level response rather than every listener’s perception. Individual differences in hearing thresholds, temporal resolution, and the interpretation of ambiguous sounds may cause some users to recover the physical ground truth or report a different perceptual outcome [17], [39], [41]. Such responses would not match the human-reference answer and would therefore be rejected. Consequently, the observed HARs may not generalize to populations whose auditory characteristics are underrepresented."
    },
    {
      "title": "Broader Reverse-Capability Instantiations",
      "text": "Our implementation draws on psychoacoustics, but the reverse-capability framework is not limited to psychoacoustic mechanisms or the audio modality. Within audio CAPTCHA design, future work could investigate whether higher-level linguistic, semantic, or cognitive processing of auditory content can produce the required stable response divergence. The same principle could be extended beyond audio to visual and multimodal settings, including visual illusions, temporal-order perception, and cross-modal integration. Compatible mechanisms within and across modalities could be combined under a joint verifier, potentially increasing challenge diversity and reducing dependence on any single mechanism."
    },
    {
      "title": "Attacker-Model Scope and Stronger Adaptive Attacks",
      "text": "Our security evaluation is limited to general-purpose LALMs used as black-box solvers with inference-time adaptation, excluding learned or optimization-based adaptation using labeled CAPTCHA data or white-box model access. Such adaptation could more directly capture the mapping from acoustic cues to verifier-accepted human responses. Future work should therefore evaluate mechanism-specific solver fine-tuning and automated optimization of prompts, adversarial suffixes, or audio transformations through gradients, surrogate models, or black-box search to increase the probability of producing y†H(x)."
    }
  ],
  "usability": [
    [
      "HIPI",
      78,
      51.1,
      22,
      2.68
    ],
    [
      "YINGCHEN",
      90,
      28.6,
      12,
      3.1
    ],
    [
      "Composite",
      76,
      81.7,
      28,
      null
    ],
    [
      "Control",
      18,
      24.9,
      48,
      1.96
    ],
    [
      "Math",
      90,
      16.3,
      18,
      3.34
    ],
    [
      "Character",
      84,
      21.3,
      34,
      3.06
    ],
    [
      "Pauses",
      94,
      22.7,
      18,
      4.1
    ],
    [
      "Categories",
      96,
      25.9,
      32,
      3.38
    ],
    [
      "aaeCAPTCHA",
      12,
      36.6,
      68,
      1.78
    ],
    [
      "Yeehaw",
      24,
      28.5,
      74,
      1.66
    ],
    [
      "Meutzner",
      38,
      41.6,
      50,
      1.5
    ],
    [
      "Volcano",
      6,
      31.3,
      66,
      1.7
    ]
  ],
  "acceptance": [
    [
      "HIPI",
      78,
      19
    ],
    [
      "YINGCHEN",
      90,
      17
    ],
    [
      "HIPI + YINGCHEN",
      76,
      3
    ]
  ]
};
