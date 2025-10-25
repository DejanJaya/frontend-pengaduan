import Swal from "sweetalert2";

export const showError = (errors) => {
  Swal.fire({
    icon: "error",
    title: "Terjadi Error!",
    html: `
      <ul class="error-list">
        ${errors.map((e) => `<li>${e}</li>`).join("")}
      </ul>
    `,
    confirmButtonText: "OK",
    confirmButtonColor: "#7c4dff",
  });
};

export const showSuccess = (message) => {
  Swal.fire({
    icon: "success",
    title: "Berhasil!",
    text: message,
    confirmButtonColor: "#28a745",
  });
};
