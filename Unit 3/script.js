const copyErpButton = document.getElementById("copyErp");
const printCardButton = document.getElementById("printCard");
const erpNumber = document.getElementById("erpNumber");
const copyStatus = document.getElementById("copyStatus");

copyErpButton.addEventListener("click", async function () {
    try {
        await navigator.clipboard.writeText(erpNumber.textContent);
        copyStatus.textContent = "ERP number copied.";
    } catch (error) {
        copyStatus.textContent = "Unable to copy ERP number.";
    }
});

printCardButton.addEventListener("click", function () {
    window.print();
});
