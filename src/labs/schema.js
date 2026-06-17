// Schema documentation for lab configurations
// This describes the shape of the config object.

export const LabSchema = {
  id: "string", // Unique identifier for the lab
  title: "string", // Display title
  subject: "string", // E.g., "Physics", "Chemistry"
  description: "string", // Brief description of the lab's goal
  equipment: [
    {
      id: "string", // Unique ID for the equipment
      name: "string", // Display name
      icon: "string", // Identifier for an icon (e.g., Lucide icon name)
      type: "string", // Category (e.g., "mirror", "screen", "source")
      initialState: "object" // Initial properties (e.g., position, value)
    }
  ],
  steps: [
    {
      id: "string",
      instruction: "string", // Text shown to the user
      requiredAction: {
        type: "string", // "drag-drop", "button-click", "value-input"
        itemId: "string", // The equipment being acted upon
        targetId: "string", // The target (for drag-drop) or value (for input)
      },
      onSuccess: {
        sound: "string", // Name of the sound to play (e.g., "success", "click")
        feedback: "string", // Positive feedback text
        advanceTo: "string" // ID of the next step (or null if finished)
      },
      onFailure: {
        sound: "string", // Default is usually 'error'
        feedback: "string" // Hint for retry
      }
    }
  ],
  completionMessage: "string" // Message shown when all steps are done
};
