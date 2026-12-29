/* Игра узнаёт, что запущена программой: window.DESKTOP. quit() — закрыть программу. */
const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('DESKTOP',{quit:()=>ipcRenderer.send('quit')});
