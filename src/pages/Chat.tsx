import React from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { ChatSimulator } from '@/components/ChatSimulator';

const Chat = () => {
  return (
    <DashboardLayout>
      <div className="h-full">
        <ChatSimulator onBack={() => window.history.back()} />
      </div>
    </DashboardLayout>
  );
};

export default Chat;