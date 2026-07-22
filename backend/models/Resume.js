const mongoose = require("mongoose");

// Resume schema storing uploaded resume, extracted data and ATS analysis
const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    originalFileName: {
      type: String,
      trim: true,
      required: true,
    },

    storedFileName: {
      type: String,
      trim: true,
      required: true,
    },

    filePath: {
      type: String,
      required: true,
      select: false,
    },

    resumeText: {
      type: String,
      default: "",
      select: false,
    },

    email: {
      type: String,
      trim: true,
      default: "",
    },

    phone: {
      type: String,
      trim: true,
      default: "",
    },

    github: {
      type: String,
      trim: true,
      default: "",
    },

    linkedin: {
      type: String,
      trim: true,
      default: "",
    },

    education: {
      type: String,
      default: "",
    },

    experience: {
      type: String,
      default: "",
    },

    projects: {
      type: [
        {
          title: {
            type: String,
            trim: true,
            default: "",
          },

          github: {
            type: String,
            trim: true,
            default: "",
          },

          description: {
            type: String,
            default: "",
          },

          technologies: {
            type: [String],
            default: [],
          },
        },
      ],
      default: [],
    },

    projectAnalysis: {
      totalProjects: {
        type: Number,
        default: 0,
      },

      averageTechnologies: {
        type: Number,
        default: 0,
      },

      strongProjects: {
        type: Number,
        default: 0,
      },

      weakProjects: {
        type: Number,
        default: 0,
      },
    },

    achievements: {
      type: [String],
      default: [],
    },

    // Stores calculated ATS scores and extracted skills
    analysis: {
      atsScore: {
        type: Number,
        default: 0,
      },

      skillScore: {
        type: Number,
        default: 0,
      },

      projectScore: {
        type: Number,
        default: 0,
      },

      resumeLengthScore: {
        type: Number,
        default: 0,
      },

      contactScore: {
        type: Number,
        default: 0,
      },

      githubScore: {
        type: Number,
        default: 0,
      },

      linkedinScore: {
        type: Number,
        default: 0,
      },

      educationScore: {
        type: Number,
        default: 0,
      },

      experienceScore: {
        type: Number,
        default: 0,
      },

      totalSkills: {
        type: Number,
        default: 0,
      },

      matchedSkills: {
        type: [String],
        default: [],
      },

      missingSkills: {
        type: [String],
        default: [],
      },

      resumeSkills: {
        type: [String],
        default: [],
      },

      resumeLength: {
        type: Number,
        default: 0,
      },
    },

    jobDescription: {
      type: String,
      trim: true,
      default: "",
    },

    // Skills extracted from Job Description
    jobSkills: {
      type: [String],
      default: [],
      index: true,
    },

    matchScore: {
      type: Number,
      default: 0,
    },

    recommendedSkills: {
      type: [String],
      default: [],
    },

    suggestions: {
      type: [String],
      default: [],
    },

    // Section-wise feedback generated after analysis
    feedback: {
      contact: {
        status: {
          type: String,
          default: "",
        },

        reason: {
          type: String,
          default: "",
        },
      },

      education: {
        status: {
          type: String,
          default: "",
        },

        reason: {
          type: String,
          default: "",
        },
      },

      experience: {
        status: {
          type: String,
          default: "",
        },

        reason: {
          type: String,
          default: "",
        },
      },

      projects: {
        status: {
          type: String,
          default: "",
        },

        reason: {
          type: String,
          default: "",
        },
      },

      achievements: {
        status: {
          type: String,
          default: "",
        },

        reason: {
          type: String,
          default: "",
        },
      },

      resumeLength: {
        status: {
          type: String,
          default: "",
        },

        reason: {
          type: String,
          default: "",
        },
      },
    },

    // Tracks resume processing stage
    status: {
      type: String,
      enum: ["uploaded", "parsed", "analyzed", "matched"],
      default: "uploaded",
    },
  },
  {
    timestamps: true,
  },
);

const Resume = mongoose.model("Resume", resumeSchema);

module.exports = Resume;
