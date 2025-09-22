import { useState } from 'react'
import HealthChatbot from '../HealthChatbot'

export default function HealthChatbotExample() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const handleSendMessage = async (message: string): Promise<string> => {
    // Simulate AI response delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock AI responses based on message content
    const responses = {
      'flu': "Common flu symptoms include fever, body aches, fatigue, sore throat, and congestion. Rest, stay hydrated, and consider seeing a doctor if symptoms worsen or persist beyond 7-10 days.",
      'sleep': "For better sleep: maintain a regular schedule, avoid screens before bed, keep your room cool and dark, limit caffeine after 2 PM, and create a relaxing bedtime routine.",
      'doctor': "You should see a doctor if you experience: persistent fever over 101°F, severe pain, difficulty breathing, chest pain, sudden severe headache, or any symptoms that concern you.",
      'stress': "Healthy stress management includes: regular exercise, deep breathing, meditation, talking to friends/counselors, maintaining work-life balance, and getting adequate sleep."
    };

    const lowerMessage = message.toLowerCase();
    
    for (const [key, response] of Object.entries(responses)) {
      if (lowerMessage.includes(key)) {
        return response;
      }
    }

    return "I understand you're asking about health topics. While I can provide general wellness information, please remember that I'm not a replacement for professional medical advice. For specific concerns, I recommend consulting with campus health services or scheduling an appointment with a healthcare provider.";
  };

  return (
    <div className="h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Health Chatbot Demo</h1>
        <p className="text-muted-foreground mb-6">
          Click the chat button in the bottom right to interact with the AI Health Counselor.
        </p>
        
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Sample Questions</h2>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• "What are the symptoms of the flu?"</li>
              <li>• "How can I improve my sleep?"</li>
              <li>• "When should I see a doctor?"</li>
              <li>• "What are healthy stress management techniques?"</li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Features</h2>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• 24/7 AI-powered health guidance</li>
              <li>• Quick response suggestions</li>
              <li>• Minimizable chat interface</li>
              <li>• Conversation history</li>
            </ul>
          </div>
        </div>
      </div>

      <HealthChatbot
        isOpen={isOpen}
        onToggle={() => setIsOpen(!isOpen)}
        onSendMessage={handleSendMessage}
        isMinimized={isMinimized}
        onMinimize={() => setIsMinimized(!isMinimized)}
      />
    </div>
  );
}