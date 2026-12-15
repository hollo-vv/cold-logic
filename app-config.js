/* App settings that differ between builds. Safe to edit; nothing secret goes here.
   CL_PLAY   true only in the Google Play build: no ERP sync, no bank-SMS import.
   CL_AUTH   turns on required Google sign-in. Put the Web client ID from
             Firebase, Authentication, Sign-in method, Google, Web SDK configuration.
             Leave it null to run without accounts (the app works exactly as before).
   CL_LINKS  public pages shown on the sign-in screen and in Settings.
   The Firebase apiKey and projectId are in firebase-config.js. Both are public values. */
window.CL_PLAY = false;
window.CL_AUTH = null; /* e.g. { webClientId: "1234567890-abc.apps.googleusercontent.com" } */
window.CL_LINKS = {
  privacy: "",
  terms: "",
  deleteAccount: ""
};
