import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getDatabase,ref,onValue,update} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js';
import {getAuth,signInWithEmailAndPassword,onAuthStateChanged,signOut} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
const app=initializeApp({apiKey:'AIzaSyC_ZakFzK1j5w29n2D4tY5-OP220wBH6F0',authDomain:'pokemon-stream-overlay-a846c.firebaseapp.com',projectId:'pokemon-stream-overlay-a846c',databaseURL:'https://pokemon-stream-overlay-a846c-default-rtdb.asia-southeast1.firebasedatabase.app',appId:'1:572121601524:web:a5de0db1d8b9dd68ba15a1'});
const auth=getAuth(app), stream=ref(getDatabase(app),'stream');
const defaults={left:'PLAYER 1',right:'PLAYER 2',a:0,b:0,round:'予選',commentary:'',mode:'live'};
export {auth,stream,defaults,onValue,update,signInWithEmailAndPassword,onAuthStateChanged,signOut};
