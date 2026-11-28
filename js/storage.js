
/* ==================================
   StudyStudio - Offline Storage
   ================================== */

const StudyStorage = {

  // Data सेव करना
  save(key, data) {
    try {
      localStorage.setItem(
        "studystudio_" + key,
        JSON.stringify(data)
      );

      return true;
    } catch (error) {
      console.error("Save failed:", error);
      return false;
    }
  },

  // सेव किया हुआ Data पढ़ना
  get(key, defaultValue = []) {
    try {
      const data = localStorage.getItem(
        "studystudio_" + key
      );

      return data ? JSON.parse(data) : defaultValue;
    } catch (error) {
      console.error("Read failed:", error);
      return defaultValue;
    }
  },

  // किसी Data को हटाना
  remove(key) {
    localStorage.removeItem("studystudio_" + key);
  },

  // सभी StudyStudio Data हटाना
  clearAll() {
    Object.keys(localStorage)
      .filter(key => key.startsWith("studystudio_"))
      .forEach(key => localStorage.removeItem(key));
  }

};

console.log("StudyStudio Storage Ready!");
