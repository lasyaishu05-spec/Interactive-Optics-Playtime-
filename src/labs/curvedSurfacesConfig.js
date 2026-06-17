export const getConcaveMirrorLab = () => {
  return {
    id: "concave-mirror-image",
    title: "Image Formation by a Concave Mirror",
    subject: "PHYSICS",
    subjectEmoji: "⚛️",
    simulationRenderer: 'optics',
    opticsParams: { f: 150 }, // f=150px
    description: "Drag the object to different positions in front of the concave mirror to explore how real and virtual images are formed.",
    duration: "15 min",
    difficulty: "Advanced",
    equipment: [
      { id: "mirror", name: "Concave Mirror", icon: "🔍", type: "optics" },
      { id: "candle", name: "Lit Candle", icon: "🕯️", type: "source" }
    ],
    steps: [
      {
        id: "step-1",
        instruction: "Place the Concave Mirror at the origin.",
        requiredAction: { type: "drag-drop", itemId: "mirror", targetId: "Mirror Position (0cm)" },
        onSuccess: { sound: "click", advanceTo: "step-2" },
        onFailure: {}
      },
      {
        id: "step-2",
        instruction: "Place the Lit Candle Beyond C.",
        requiredAction: { type: "drag-drop", itemId: "candle", targetId: "Beyond C" },
        onSuccess: { sound: "click", advanceTo: "step-3" },
        onFailure: {}
      },
      {
        id: "step-3",
        instruction: "Look at the image formed. What is its nature?",
        requiredAction: { type: "question", itemId: "q1", targetValue: "Real, Inverted, Diminished", options: ["Real, Inverted, Diminished", "Virtual, Erect, Magnified", "Real, Inverted, Magnified"] },
        onSuccess: { sound: "success", advanceTo: "step-4" },
        onFailure: {}
      },
      {
        id: "step-4",
        instruction: "Now drag the Lit Candle exactly to point C.",
        requiredAction: { type: "drag-drop", itemId: "candle", targetId: "At C" },
        onSuccess: { sound: "click", advanceTo: "step-5" },
        onFailure: {}
      },
      {
        id: "step-5",
        instruction: "How does the image size compare to the object?",
        requiredAction: { type: "question", itemId: "q2", targetValue: "Same size", options: ["Magnified", "Diminished", "Same size"] },
        onSuccess: { sound: "success", advanceTo: "step-6" },
        onFailure: {}
      },
      {
        id: "step-6",
        instruction: "Drag the Lit Candle Between C and F.",
        requiredAction: { type: "drag-drop", itemId: "candle", targetId: "Between C and F" },
        onSuccess: { sound: "click", advanceTo: "step-7" },
        onFailure: {}
      },
      {
        id: "step-7",
        instruction: "Where is the image formed?",
        requiredAction: { type: "question", itemId: "q3", targetValue: "Beyond C", options: ["Between C and F", "Beyond C", "At Infinity"] },
        onSuccess: { sound: "success", advanceTo: "step-8" },
        onFailure: {}
      },
      {
        id: "step-8",
        instruction: "Drag the Lit Candle exactly to point F.",
        requiredAction: { type: "drag-drop", itemId: "candle", targetId: "At F" },
        onSuccess: { sound: "click", advanceTo: "step-9" },
        onFailure: {}
      },
      {
        id: "step-9",
        instruction: "What happens to the reflected rays?",
        requiredAction: { type: "question", itemId: "q4", targetValue: "They are parallel (image at infinity)", options: ["They converge at C", "They diverge behind mirror", "They are parallel (image at infinity)"] },
        onSuccess: { sound: "success", advanceTo: "step-10" },
        onFailure: {}
      },
      {
        id: "step-10",
        instruction: "Drag the Lit Candle Between F and P.",
        requiredAction: { type: "drag-drop", itemId: "candle", targetId: "Between F and P" },
        onSuccess: { sound: "click", advanceTo: "step-11" },
        onFailure: {}
      },
      {
        id: "step-11",
        instruction: "Is this final image real or virtual?",
        requiredAction: { type: "question", itemId: "q5", targetValue: "Virtual, Erect, Magnified", options: ["Real, Inverted, Diminished", "Virtual, Erect, Magnified", "Real, Inverted, Magnified"] },
        onSuccess: { sound: "success", advanceTo: null },
        onFailure: {}
      }
    ],
    completionMessage: "Masterful! You've successfully mapped out all 5 classic object positions for a concave mirror.",
    takeaways: [
      "When the object is beyond F, the image is <b>Real and Inverted</b>.",
      "As the object moves closer to F from infinity, the real image moves further away and grows larger.",
      "When the object crosses F and is close to the mirror (Between F and P), the image suddenly becomes <b>Virtual, Erect, and Magnified</b>."
    ]
  };
};

export const findingNormalLab = {
  id: "finding-normal",
  title: "Finding the Normal to a Curved Surface",
  subject: "PHYSICS",
  subjectEmoji: "⚛️",
  simulationRenderer: 'optics',
  description: "Learn how to find the normal at any point on a concave mirror by drawing a line from the center of curvature.",
  duration: "5 min",
  difficulty: "Beginner",
  equipment: [
    { id: "mirror", name: "Concave Mirror", icon: "🔍", type: "optics" },
    { id: "center_c", name: "Center of Curvature (C)", icon: "📍", type: "marker" },
    { id: "normal_line", name: "Normal Line", icon: "➖", type: "tool" }
  ],
  steps: [
    {
      id: "step-1",
      instruction: "Place the Concave Mirror at the origin.",
      requiredAction: { type: "drag-drop", itemId: "mirror", targetId: "Mirror Position (0cm)" },
      onSuccess: { sound: "click", advanceTo: "step-2" },
      onFailure: {}
    },
    {
      id: "step-2",
      instruction: "Mark the Center of Curvature (C) in front of the mirror.",
      requiredAction: { type: "drag-drop", itemId: "center_c", targetId: "Position C" },
      onSuccess: { sound: "click", advanceTo: "step-3" },
      onFailure: {}
    },
    {
      id: "step-3",
      instruction: "Draw the Normal Line connecting point C to a point on the mirror surface.",
      requiredAction: { type: "drag-drop", itemId: "normal_line", targetId: "Mirror Surface" },
      onSuccess: { sound: "click", advanceTo: "step-4" },
      onFailure: {}
    },
    {
      id: "step-4",
      instruction: "What is the angle (in degrees) between the normal line and the tangent to the mirror at the point of incidence?",
      requiredAction: { type: "question", label: "Angle (degrees):", itemId: "angle_value", targetValue: 90 },
      onSuccess: { sound: "success", advanceTo: null },
      onFailure: {}
    }
  ],
  completionMessage: "Excellent! You learned that any line drawn from the center of curvature to the mirror surface is perpendicular to the tangent at that point.",
  takeaways: [
    "The <b>Normal</b> to a curved surface at any point is the line passing through that point and the <b>Center of Curvature (C)</b>.",
    "The normal is always perpendicular (<code class='text-blue-600 bg-blue-100 px-1 rounded'>90°</code>) to the tangent at the point of incidence."
  ]
};

export const findingFocusLab = {
  id: "finding-focus",
  title: "Finding Focus of a Concave Mirror Using Sunlight",
  subject: "PHYSICS",
  subjectEmoji: "⚛️",
  simulationRenderer: 'optics',
  description: "Use sunlight and a concave mirror to locate the focal point by finding where the sun's rays converge.",
  duration: "7 min",
  difficulty: "Beginner",
  equipment: [
    { id: "mirror", name: "Concave Mirror", icon: "🔍", type: "optics" },
    { id: "sunlight", name: "Sunlight Rays", icon: "☀️", type: "source" },
    { id: "paper", name: "Piece of Paper", icon: "📄", type: "screen" }
  ],
  steps: [
    {
      id: "step-1",
      instruction: "Face the Concave Mirror towards the distant sunlight.",
      requiredAction: { type: "drag-drop", itemId: "mirror", targetId: "Facing Sun" },
      onSuccess: { sound: "click", advanceTo: "step-2" },
      onFailure: {}
    },
    {
      id: "step-2",
      instruction: "The sunlight rays are arriving parallel to the principal axis.",
      requiredAction: { type: "drag-drop", itemId: "sunlight", targetId: "Parallel Rays" },
      onSuccess: { sound: "click", advanceTo: "step-3" },
      onFailure: {}
    },
    {
      id: "step-3",
      instruction: "Place the piece of paper in front of the mirror to catch the concentrated light.",
      requiredAction: { type: "drag-drop", itemId: "paper", targetId: "In front of mirror" },
      onSuccess: { sound: "click", advanceTo: "step-4" },
      onFailure: {}
    },
    {
      id: "step-4",
      instruction: "Adjust the paper distance until the sun's image is a sharp, bright point. The radius of curvature is 20cm. At what distance (in cm) will the image be sharpest?",
      requiredAction: { type: "question", label: "Focal distance (cm):", itemId: "focus_value", targetValue: 10 },
      onSuccess: { sound: "success", advanceTo: null },
      onFailure: {}
    }
  ],
  completionMessage: "Brilliant! You found the focal point by converging parallel light rays.",
  takeaways: [
    "Light rays coming from a distant object (like the sun) are considered <b>parallel</b> to the principal axis.",
    "Parallel rays striking a concave mirror converge at a specific point called the <b>Principal Focus (F)</b>.",
    "The focal length is half the radius of curvature (<code class='text-blue-600 bg-blue-100 px-1 rounded'>f = R/2</code>)."
  ]
};

export const getAllLabs = () => [findingNormalLab, findingFocusLab, getConcaveMirrorLab()];
