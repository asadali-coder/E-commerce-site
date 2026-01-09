export function showToast(operation, id) {
  const toast = document.createElement("div");
  toast.classList.add("toast");

  // set content of the toast based on the operation
  if (operation === "add") {
    toast.textContent = `Product with ID ${id} has been added.`;
  } else {
    toast.textContent = `Product with ID ${id} has been deleted.`;
  }

  document.body.appendChild(toast);

  //auto remove a toast text after a few seconds
  setTimeout(() => {
    toast.remove();
  }, 2000);
}
