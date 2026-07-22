import React from 'react';
import { AppRouter } from './routes/AppRouter';
import { NotificationProvider } from './components/notifications/NotificationProvider';
import { ConfirmProvider } from './components/notifications/ConfirmProvider';

import './index.css';

function App() {

  return (

    <NotificationProvider>
  <ConfirmProvider>

      <AppRouter />
  </ConfirmProvider>

    </NotificationProvider>

  );

}

export default App;