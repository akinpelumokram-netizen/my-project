import './style.css'

const themeToggle = document.getElementById('theme-toggle')
const htmlElement = document.documentElement
const savedTheme = localStorage.getItem('theme')

if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
  htmlElement.classList.add('dark')
}

if (themeToggle instanceof HTMLButtonElement) {
  themeToggle.addEventListener('click', () => {
    htmlElement.classList.toggle('dark')
    localStorage.setItem('theme', htmlElement.classList.contains('dark') ? 'dark' : 'light')
  })
}

const hamburger = document.getElementById('hamburger')
const mobileMenu = document.getElementById('mobile-menu')

if (hamburger instanceof HTMLButtonElement && mobileMenu instanceof HTMLElement) {
  hamburger.addEventListener('click', () => {
    const isExpanded = hamburger.getAttribute('aria-expanded') === 'true'
    hamburger.setAttribute('aria-expanded', String(!isExpanded))
    mobileMenu.classList.toggle('hidden', isExpanded)
  })

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden')
      hamburger.setAttribute('aria-expanded', 'false')
    })
  })
}

const form = document.getElementById('multi-step-form')
const steps = document.querySelectorAll('.form-step')
const prevBtn = document.getElementById('prev-btn')
const nextBtn = document.getElementById('next-btn')
const submitBtn = document.getElementById('submit-btn')
const stepLabel = document.getElementById('step-label')
const progressBar = document.getElementById('progress-bar')
const successMsg = document.getElementById('success-message')

if (
  form instanceof HTMLFormElement &&
  steps.length > 0 &&
  prevBtn instanceof HTMLButtonElement &&
  nextBtn instanceof HTMLButtonElement &&
  submitBtn instanceof HTMLButtonElement &&
  stepLabel instanceof HTMLElement &&
  progressBar instanceof HTMLElement &&
  successMsg instanceof HTMLElement
) {
  let currentStep = 0

  function updateStep() {
    steps.forEach((step, index) => {
      step.classList.toggle('hidden', index !== currentStep)
    })

    stepLabel.textContent = `Step ${currentStep + 1} of ${steps.length}`
    progressBar.style.width = `${((currentStep + 1) / steps.length) * 100}%`
    prevBtn.classList.toggle('hidden', currentStep === 0)
    nextBtn.classList.toggle('hidden', currentStep === steps.length - 1)
    submitBtn.classList.toggle('hidden', currentStep !== steps.length - 1)
  }

  nextBtn.addEventListener('click', () => {
    const activeStep = steps[currentStep]
    const requiredFields = activeStep.querySelectorAll('input[required]')
    const isValid = Array.from(requiredFields).every((field) => field.reportValidity())

    if (isValid && currentStep < steps.length - 1) {
      currentStep++
      updateStep()
    }
  })

  prevBtn.addEventListener('click', () => {
    if (currentStep > 0) {
      currentStep--
      updateStep()
    }
  })

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    form.classList.add('hidden')
    successMsg.classList.remove('hidden')
  })

  updateStep()
}
