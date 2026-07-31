export const loadSubjects = () => {
  const data = localStorage.getItem("subjects");
  return data
    ? JSON.parse(data)
    : [
        { id: 1, name: "React" },
        { id: 2, name: "Java" },
        { id: 3, name: "DBMS" },
      ];
};

export const loadTasks = () => {
  const data = localStorage.getItem("tasks");
  return data ? JSON.parse(data) : [];
};

export const saveSubjects = (subjects) => {
  localStorage.setItem("subjects", JSON.stringify(subjects));
};

export const saveTasks = (tasks) => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};