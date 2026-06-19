console.log("script loaded");

const forms = document.querySelectorAll(".delete-form");

forms.forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    Swal.fire({
      title: "Are you Sure ?",
      text: "if you are click on yes button click this student detail permanently",
      icon: "warning",
      showCancelButton: true,
    }).then((res) => {
      if (res.isConfirmed) {
        form.submit();
      }
    });
  });
});
