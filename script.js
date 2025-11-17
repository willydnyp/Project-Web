function buyNow(productName) {
    alert(`Terima kasih telah membeli ${productName}!\nTim kami akan segera menghubungi Anda.`);
}

document.getElementById("loginForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      // Simulasi validasi (ganti dengan fetch ke server nyata)
      if (username === "willy" && password === "12345") {
        document.getElementById("message").style.color = "green";
        document.getElementById("message").textContent = "Login berhasil!";
        // window.location.href = "/dashboard";
      } else {
        document.getElementById("message").style.color = "red";
        document.getElementById("message").textContent = "Email atau password salah.";
      }
    });