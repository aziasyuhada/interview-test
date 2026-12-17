const path = require('path');
const { app, BrowserWindow, ipcMain } = require('electron');
const PouchDB = require('pouchdb');

const LOCAL_USER = {
  _id: 'local@aemenersol.com',
  username: 'local@aemenersol.com',
  password: 'Local@123',
};

let usersDb;

async function seedLocalUser() {
  usersDb = new PouchDB(path.join(app.getPath('userData'), 'aem-users'));

  try {
    await usersDb.get(LOCAL_USER._id);
  } catch (error) {
    if (error && error.status === 404) {
      await usersDb.put(LOCAL_USER);
      console.log('Seeded local PouchDB user:', LOCAL_USER.username);
    } else {
      throw error;
    }
  }
}

ipcMain.handle('login-local', async (_event, { username, password }) => {
  try {
    const user = await usersDb.get(String(username || '').trim());
    return user.password === String(password || '');
  } catch {
    return false;
  }
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 750,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  // Angular app must be running (yarn start)
  win.loadURL('http://localhost:4200');
}

app.whenReady().then(async () => {
  await seedLocalUser();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
