interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

type FilterType = "all" | "incmpl" | "cmpl";

const storageKey = "todoList";
let curFilter: FilterType = "all";

function loadTodoList(): Todo[] {
  const savedData = localStorage.getItem(storageKey);
  const initialList = [
    { id: 1, text: "장보기", completed: false },
    { id: 2, text: "운동하기", completed: true },
    { id: 3, text: "스프링 공부", completed: false },
  ]

  if (!savedData) {
    localStorage.setItem(storageKey, JSON.stringify(todoList));
    return initialList;
  }

  try {
    return JSON.parse(savedData);
  } catch (e) {
    console.error("LocalStorage 데이터를 읽어오는데 실패했습니다.", e);
    return initialList;
  }
}

let todoList: Todo[] = loadTodoList();

const inputTag = document.getElementById("add-todo") as HTMLInputElement;
const addBtn = document.getElementById("add-new-todo") as HTMLButtonElement;
const todoListTag = document.getElementById("todo-list") as HTMLUListElement;
const filterSearch = document.getElementById("todo-filters") as HTMLElement;

// 1. 할 일 삭제 및 체크박스 토글 (이벤트 위임)
todoListTag.addEventListener('click', (e: MouseEvent) => {
  const target = e.target as HTMLElement;

  if (target.id.startsWith("del-todo-")) {
    const idxToRemove = Number(target.dataset.id);
    console.log(target.dataset.id)
    todoList = todoList.filter(todo => todo.id !== idxToRemove);
    render();
    return;
  }

  if (target.tagName === "INPUT" && (target as HTMLInputElement).type === "checkbox") {
    const checkbox = target as HTMLInputElement;
    const targetId = Number(checkbox.dataset.id);

    todoList = todoList.map(todo => todo.id === targetId ? { ...todo, completed: checkbox.checked } : todo);
    render();
  }
});

// 2. 엔터키 입력 이벤트 + 할 일 추가
inputTag.addEventListener('keydown', (e: KeyboardEvent) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addNewTodo();
  }
});

addBtn.addEventListener('click', addNewTodo);

function addNewTodo(): void {
  if (inputTag.value.trim().length === 0) {
    alert("할 일을 입력해주세요.");
  } else {
    const nextId = todoList.length > 0 ? Math.max(...todoList.map(t => t.id)) + 1 : 1;
    todoList.push({
      id: nextId,
      text: inputTag.value.trim(),
      completed: false
    });
    render();
    inputTag.value = "";
  }
}

// 3. 필터 버튼 클릭 이벤트 (타겟 예외 처리 추가)
filterSearch.addEventListener('click', (e: MouseEvent) => {
  const filterBtn = e.target as HTMLButtonElement;

  // dataset.filter가 없는 영역(여백 등)을 클릭하면 무시하도록 예외 처리
  if (!filterBtn.dataset.filter) return;

  curFilter = filterBtn.dataset.filter as FilterType;
  render();
})

function render(): void {
  const incmplTodoCntTag = document.getElementById("incomplete-todo-cnt") as HTMLParagraphElement;
  const todoLen = todoList.length;
  let incmplTodoCnt = 0;
  let cmplTodoCnt = 0;

  todoList.forEach(todo => todo.completed === false ? incmplTodoCnt++ : cmplTodoCnt++);

  const filteredTodos = todoList.filter(todo => {
    if (curFilter === "all") return true;
    else if (curFilter === "incmpl") return todo.completed === false;
    else return todo.completed === true;
  });

  let listInnerHTML = filteredTodos.map(todo => {
    return `
    <li>
      <div>
        <input 
          type="checkbox" 
          id="todo-${todo.id}" 
          ${todo.completed ? "checked" : ""}
          data-id="${todo.id}"
        >
        <label for="todo-${todo.id}">${todo.text}</label>
      </div>
      <button id="del-todo-${todo.id}" data-id="${todo.id}">x</button>
    </li>
    `
  });

  todoListTag.innerHTML = listInnerHTML.join(" ");
  incmplTodoCntTag.textContent = `남은 항목: ${incmplTodoCnt}개`;
  filterSearch.innerHTML = `
    <nav aria-label="할 일 완료 상태별로 필터">
      <button type="button" class="${curFilter === "all" ? "active-tab" : ""}" data-filter="all">전체(${todoLen})</button>
      <button type="button" class="${curFilter === "incmpl" ? "active-tab" : ""}" data-filter="incmpl">미완료(${incmplTodoCnt})</button>
      <button type="button" class="${curFilter === "cmpl" ? "active-tab" : ""}" data-filter="cmpl">완료(${cmplTodoCnt})</button>
    </nav>
  `;

  localStorage.setItem(storageKey, JSON.stringify(todoList));
}

render();