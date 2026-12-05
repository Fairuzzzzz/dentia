import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["input", "list", "diagnosis"]

  connect() {
    this.hideList()
  }

  async search(event) {
    const query = event.currentTarget.value.trim()
    if (query.length < 2) {
      this.hideList()
      return
    }

    const response = await fetch(`/icd_codes/search?q=${encodeURIComponent(query)}`)
    const codes = await response.json()

    if (codes.length === 0) {
      this.listTarget.innerHTML = '<div class="px-3 py-2 text-sm text-gray-500">Tidak ditemukan</div>'
    } else {
      this.listTarget.innerHTML = codes.map((icd) => this.optionHtml(icd)).join("")
    }

    this.listTarget.classList.remove("hidden")
  }

  select(event) {
    const { code, description } = event.currentTarget.dataset
    this.inputTarget.value = code
    if (this.hasDiagnosisTarget) {
      this.diagnosisTarget.value = description
    }
    this.hideList()
  }

  blur() {
    setTimeout(() => this.hideList(), 200)
  }

  optionHtml(icd) {
    const english = icd.description_en && icd.description_en !== icd.description
      ? `<span class="block text-xs text-gray-400">${this.escape(icd.description_en)}</span>`
      : ""

    return `
      <button type="button" data-action="click->icd-autocomplete#select"
        data-code="${this.escape(icd.code)}" data-description="${this.escape(icd.description)}"
        class="w-full text-left px-3 py-2 hover:bg-teal-50 dark:hover:bg-gray-700 transition">
        <span class="font-mono text-xs text-teal-600">${this.escape(icd.code)}</span>
        <span class="text-sm text-gray-700 dark:text-gray-300 ml-2">${this.escape(icd.description)}</span>
        ${english}
      </button>
    `
  }

  escape(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
  }

  hideList() {
    this.listTarget.classList.add("hidden")
  }
}
