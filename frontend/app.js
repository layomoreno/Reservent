
// ============================================================
// Performance Utilities (AAA)
// ============================================================
const debounce = (func, wait) => {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
};


// ============================================================
// API Configuration
// ============================================================
const BASE_API_URL = 'http://localhost:8000/api';
const API_URL = `${BASE_API_URL}/auth`;
const WS_URL = 'ws://localhost:8000/api/notifications/ws';
const NOTIFICATIONS_API_URL = `${BASE_API_URL}/notifications`;
// Wompi Sandbox Configuration
// ✅ La clave pública es segura en el frontend
// ⚠️  Reemplaza con tu llave real en: https://comercios.wompi.co → Developers → Sandbox
// ============================================================
const WOMPI_SANDBOX_URL = 'https://sandbox.wompi.co/v1';
const WOMPI_PUBLIC_KEY = 'pub_test_t3ZFbxAUxMgpBMomxNSAQTM20sMos3RO'; // Llave pública de prueba

// ============================================================
// DOM Elements — Global
// ============================================================
const mainHeader = document.getElementById('mainHeader');
const headerBrand = document.getElementById('headerBrand');
const headerBackBtn = document.getElementById('headerBackBtn');
const headerBackText = document.getElementById('headerBackText');
const headerNav = document.getElementById('headerNav');
const headerRight = document.getElementById('headerRight');
const headerAvatar = document.getElementById('headerAvatar');
const btnNavLogin = document.getElementById('btnNavLogin');

const mainContainer = document.getElementById('mainContainer');
const brandLogo = document.getElementById('brandLogo');
const authCard = document.getElementById('authCard');
const notification = document.getElementById('notification');
const notifMessage = document.getElementById('notifMessage');
const loader = document.getElementById('loaderOverlay');

// ============================================================
// Views
// ============================================================
const loginView = document.getElementById('loginView');
const registerView = document.getElementById('registerView');
const dashboardView = document.getElementById('dashboardView');
const changePasswordView = document.getElementById('changePasswordView');
const editProfileView = document.getElementById('editProfileView');
const profileSuccessView = document.getElementById('profileSuccessView');
const profileConflictView = document.getElementById('profileConflictView');
const recoverRequestView = document.getElementById('recoverRequestView');
const recoverResetView = document.getElementById('recoverResetView');
const eventsGridView = document.getElementById('eventsGridView');
const myEventsView = document.getElementById('myEventsView');
const adminEventFormView = document.getElementById('adminEventFormView');
const checkoutView = document.getElementById('checkoutView');
const myTicketsView = document.getElementById('myTicketsView');
const adminValidatorView = document.getElementById('adminValidatorView');

// ============================================================
// Navigation Tabs & Admin Buttons
// ============================================================
const navEvents = document.getElementById('navEvents');
const navMyEvents = document.getElementById('navMyEvents');
const navMyTickets = document.getElementById('navMyTickets');
const navProfile = document.getElementById('navProfile');
const navValidator = document.getElementById('navValidator');
const adminCreateEventBtn = document.getElementById('adminCreateEventBtn');
const myEventsCreateBtn = document.getElementById('myEventsCreateBtn');
const myEventSearchInput = document.getElementById('myEventSearchInput');
const myEventModalityFilter = document.getElementById('myEventModalityFilter');
const myEventTypeFilter = document.getElementById('myEventTypeFilter');
const myEventsGridContainer = document.getElementById('myEventsGridContainer');
const toRecoverRequest = document.getElementById('toRecoverRequest');

// ============================================================
// Recovery Form Fields & Checklists
// ============================================================
const recoverRequestForm = document.getElementById('recoverRequestForm');
const recoverReqEmail = document.getElementById('recoverReqEmail');
const recoverResetForm = document.getElementById('recoverResetForm');
const recoverResetCode = document.getElementById('recoverResetCode');
const recoverNewPassword = document.getElementById('recoverNewPassword');
const recoverConfirmPassword = document.getElementById('recoverConfirmPassword');
const resendRCBtn = document.getElementById('resendRCBtn');
const saveRCBtn = document.getElementById('saveRCBtn');
const rcValLength = document.getElementById('rcValLength');
const rcValUpper = document.getElementById('rcValUpper');
const rcValLower = document.getElementById('rcValLower');
const rcValNumber = document.getElementById('rcValNumber');
const rcValSpecial = document.getElementById('rcValSpecial');
const rcValMatch = document.getElementById('rcValMatch');

// ============================================================
// Event Form & Filters
// ============================================================
const eventForm = document.getElementById('eventForm');
const eventFormId = document.getElementById('eventFormId');
const eventFormName = document.getElementById('eventFormName');
const eventFormDescription = document.getElementById('eventFormDescription');
const eventFormType = document.getElementById('eventFormType');
const eventFormModality = document.getElementById('eventFormModality');
const eventFormLocation = document.getElementById('eventFormLocation');
const eventFormStart = document.getElementById('eventFormStart');
const eventFormEnd = document.getElementById('eventFormEnd');
const eventFormCapacity = document.getElementById('eventFormCapacity');
const eventFormStatus = document.getElementById('eventFormStatus');
const eventFormStatusGroup = document.getElementById('eventFormStatusGroup');
const eventFormBanner = document.getElementById('eventFormBanner');
const eventFormBannerFile = document.getElementById('eventFormBannerFile');
const bannerDragZone = document.getElementById('bannerDragZone');
const bannerPreviewWrapper = document.getElementById('bannerPreviewWrapper');
const bannerPreviewImg = document.getElementById('bannerPreviewImg');
const btnChangeBanner = document.getElementById('btnChangeBanner');
const btnDeleteBanner = document.getElementById('btnDeleteBanner');
const bannerUploadContainer = document.getElementById('bannerUploadContainer');
const eventFormPrice = document.getElementById('eventFormPrice');
const saveEventFormBtn = document.getElementById('saveEventFormBtn');
const cancelEventFormBtn = document.getElementById('cancelEventFormBtn');
const eventFormTitle = document.getElementById('eventFormTitle');
const eventFormDesc = document.getElementById('eventFormDesc');
const backToEventsFromForm = document.getElementById('backToEventsFromForm');

// Event search and filter inputs
const eventSearchInput = document.getElementById('eventSearchInput');
const eventModalityFilter = document.getElementById('eventModalityFilter');
const eventTypeFilter = document.getElementById('eventTypeFilter');
const eventsGridContainer = document.getElementById('eventsGridContainer');

// ============================================================
// Checkout View Fields
// ============================================================
const backToEventsFromCheckout = document.getElementById('backToEventsFromCheckout');
const checkoutEventName = document.getElementById('checkoutEventName');
const checkoutEventDetails = document.getElementById('checkoutEventDetails');
const checkoutAvailableSeats = document.getElementById('checkoutAvailableSeats');
const checkoutQuantity = document.getElementById('checkoutQuantity');
const btnDecQty = document.getElementById('btnDecQty');
const btnIncQty = document.getElementById('btnIncQty');
const checkoutTotalText = document.getElementById('checkoutTotalText');
const paymentForm = document.getElementById('paymentForm');
const paymentHolderName = document.getElementById('paymentHolderName');
const paymentCardNumber = document.getElementById('paymentCardNumber');
const paymentExpiry = document.getElementById('paymentExpiry');
const paymentCvv = document.getElementById('paymentCvv');
const paymentSubmitBtn = document.getElementById('paymentSubmitBtn');

// New Premium Redesign Selectors
const sandboxMailPanel = document.getElementById('sandboxMailPanel');
const closeSandboxMailBtn = document.getElementById('closeSandboxMailBtn');
const copySandboxCodeBtn = document.getElementById('copySandboxCodeBtn');
const sandboxMailTo = document.getElementById('sandboxMailTo');
const sandboxMailCode = document.getElementById('sandboxMailCode');

const interactiveCard = document.getElementById('interactiveCard');
const cardDisplayNumber = document.getElementById('cardDisplayNumber');
const cardDisplayHolder = document.getElementById('cardDisplayHolder');
const cardDisplayExpiry = document.getElementById('cardDisplayExpiry');
const cardDisplayCvv = document.getElementById('cardDisplayCvv');

const checkoutLoadingOverlay = document.getElementById('checkoutLoadingOverlay');
const payStep1 = document.getElementById('payStep1');
const payStep2 = document.getElementById('payStep2');
const payStep3 = document.getElementById('payStep3');
const payStep4 = document.getElementById('payStep4');

// ============================================================
// My Tickets View Elements
// ============================================================
const myTicketsGrid = document.getElementById('myTicketsGrid');
const noTicketsMessage = document.getElementById('noTicketsMessage');
const goToBuyBtn = document.getElementById('goToBuyBtn');

// ============================================================
// Access Validator View Elements
// ============================================================
const validatorForm = document.getElementById('validatorForm');
const validationSerialInput = document.getElementById('validationSerialInput');
const validateSerialBtn = document.getElementById('validateSerialBtn');
const validationResultCard = document.getElementById('validationResultCard');
const valResultIcon = document.getElementById('valResultIcon');
const valResultStatus = document.getElementById('valResultStatus');
const valResultDetails = document.getElementById('valResultDetails');

// ============================================================
// Navigation & Actions
// ============================================================
const toRegister = document.getElementById('toRegister');
const toLogin = document.getElementById('toLogin');
const toEventsGuest = document.getElementById('toEventsGuest');
const toEventsGuestRegister = document.getElementById('toEventsGuestRegister');
const toEditProfileBtn = document.getElementById('toEditProfileBtn');
const backToProfile = document.getElementById('backToProfile');
const cancelEditBtn = document.getElementById('cancelEditBtn');
const backToProfileFromSuccessBtn = document.getElementById('backToProfileFromSuccessBtn');
const backToProfileFromCP = document.getElementById('backToProfileFromCP');
const cancelCPBtn = document.getElementById('cancelCPBtn');
const btnTryAgainConflict = document.getElementById('btnTryAgainConflict');

// Inactive buttons for premium details
const deleteAccountBtn = document.getElementById('deleteAccountBtn');
const changePasswordBtn = document.getElementById('changePasswordBtn');
const btnNotifications = document.getElementById('btnNotifications');
const btnHelp = document.getElementById('btnHelp');

const avatarDropdown = document.getElementById('avatarDropdown');
const notificationDropdown = document.getElementById('notificationDropdown');
const notificationsContainer = document.getElementById('notificationsContainer');
const btnMarkAllRead = document.getElementById('btnMarkAllRead');
const btnClearAllNotifs = document.getElementById('btnClearAllNotifs');
const helpCenterModal = document.getElementById('helpCenterModal');
const btnCloseHelpCenter = document.getElementById('btnCloseHelpCenter');
const helpSearchInput = document.getElementById('helpSearchInput');
const faqAccordion = document.getElementById('faqAccordion');
const supportForm = document.getElementById('supportForm');
const supportSuccessMsg = document.getElementById('supportSuccessMsg');


// ============================================================
// Forms & Inputs
// ============================================================
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const editProfileForm = document.getElementById('editProfileForm');

// ============================================================
// Dashboard Info
// ============================================================
const userAvatar = document.getElementById('userAvatar');
const profileHeaderName = document.getElementById('profileHeaderName');
const profileHeaderEmail = document.getElementById('profileHeaderEmail');
const profileFullName = document.getElementById('profileFullName');
const profileEmail = document.getElementById('profileEmail');
const profileRegisterDate = document.getElementById('profileRegisterDate');
const profileRole = document.getElementById('profileRole');

// Edit Form Fields
const editNameInput = document.getElementById('editName');
const editEmailInput = document.getElementById('editEmail');
const valName = document.getElementById('valName');
const valEmail = document.getElementById('valEmail');

// Success Card Fields
const successNewName = document.getElementById('successNewName');
const successNewEmail = document.getElementById('successNewEmail');
const successUpdateTime = document.getElementById('successUpdateTime');

// Conflict Card Fields
const conflictNameInput = document.getElementById('conflictName');
const conflictEmailInput = document.getElementById('conflictEmail');

// Change Password Form Fields
const changePasswordForm = document.getElementById('changePasswordForm');
const cpCurrentInput = document.getElementById('cpCurrent');
const cpNewInput = document.getElementById('cpNew');
const cpConfirmInput = document.getElementById('cpConfirm');
const cpValLength = document.getElementById('cpValLength');
const cpValUpper = document.getElementById('cpValUpper');
const cpValLower = document.getElementById('cpValLower');
const cpValNumber = document.getElementById('cpValNumber');
const cpValMatch = document.getElementById('cpValMatch');

// ============================================================
// Application State
// ============================================================
let currentUser = null;
let currentCheckoutEvent = null;
let currentCheckoutReservationId = null;
let currentCheckoutQty = 1;
let eventsSearchDebounce = null;
let passwordRecoveryEmail = '';

// ============================================================
// Global Overlay Manager
// ============================================================
const GlobalOverlayManager = {
    overlayElement: document.getElementById('globalPremiumOverlay'),
    mainHeader: document.getElementById('mainHeader'),
    activeComponent: null, // Track what is currently open

    show: function(component, elevateHeader = false) {
        if (!this.overlayElement) return;
        
        this.activeComponent = component;
        this.overlayElement.classList.remove('hidden');
        
        if (elevateHeader && this.mainHeader) {
            this.mainHeader.classList.add('elevated');
        } else if (this.mainHeader) {
            this.mainHeader.classList.remove('elevated');
        }

        // Force reflow for animation
        void this.overlayElement.offsetWidth;
        this.overlayElement.classList.add('show');
    },

    hide: function() {
        if (!this.overlayElement) return;
        
        this.overlayElement.classList.remove('show');
        if (this.mainHeader) {
            this.mainHeader.classList.remove('elevated');
        }
        
        setTimeout(() => {
            if (!this.overlayElement.classList.contains('show')) {
                this.overlayElement.classList.add('hidden');
                this.activeComponent = null;
            }
        }, 300); // match CSS transition duration
    },

    closeActive: function() {
        if (this.activeComponent) {
            if (this.activeComponent === 'notification') {
                if (typeof notificationDropdown !== 'undefined' && notificationDropdown) {
                    notificationDropdown.classList.add('hidden');
                }
                const btnNotifications = document.getElementById('btnNotifications');
                if (btnNotifications) btnNotifications.classList.remove('active-glow');
            } else if (this.activeComponent === 'avatar') {
                if (typeof avatarDropdown !== 'undefined' && avatarDropdown) {
                    avatarDropdown.classList.add('hidden');
                }
                const headerAvatar = document.getElementById('headerAvatar');
                if (headerAvatar) headerAvatar.classList.remove('active-glow');
            } else if (this.activeComponent === 'help') {
                if (typeof closeHelpCenter === 'function') {
                    closeHelpCenter();
                } else if (typeof helpCenterModal !== 'undefined' && helpCenterModal) {
                    helpCenterModal.classList.add('hidden');
                    helpCenterModal.classList.remove('show');
                }
            } else if (this.activeComponent === 'mobileNav') {
                if (typeof headerNav !== 'undefined' && headerNav) {
                    headerNav.classList.remove('mobile-open');
                }
            }
            this.hide();
        }
    }
};

if (GlobalOverlayManager.overlayElement) {
    GlobalOverlayManager.overlayElement.addEventListener('click', () => {
        GlobalOverlayManager.closeActive();
    });
}


// ============================================================
// Navigation & Dynamic Header States
// ============================================================
function switchView(viewId) {
    const changeState = () => {
        const views = [
            loginView, registerView, dashboardView, changePasswordView, editProfileView,
            profileSuccessView, profileConflictView, recoverRequestView, recoverResetView,
            eventsGridView, myEventsView, adminEventFormView, checkoutView, myTicketsView, adminValidatorView,
            document.getElementById('eventAdminDashboardView')
        ];
        views.forEach(v => {
            if (v) {
                v.classList.add('hidden');
                v.classList.remove('active');
                v.style.opacity = '';
                v.style.transform = '';
            }
        });

        hideNotification();

        // Show selected view
        const activeView = document.getElementById(viewId);
        if (activeView) {
            activeView.classList.remove('hidden');
            activeView.classList.add('active');
        }
    };

    // Usar la moderna View Transitions API si está disponible para transiciones fluidas de nivel premium
    if (document.startViewTransition) {
        document.startViewTransition(() => {
            changeState();
        });
    } else {
        changeState();
    }

    // Scroll to top
    window.scrollTo(0, 0);

    // Persist active view in localStorage if it is a major view
    const majorViews = [
        'loginView', 'registerView', 'dashboardView', 'changePasswordView', 'editProfileView',
        'recoverRequestView', 'eventsGridView', 'myEventsView', 'adminEventFormView', 'checkoutView',
        'myTicketsView', 'adminValidatorView', 'eventAdminDashboardView'
    ];
    if (viewId && majorViews.includes(viewId)) {
        localStorage.setItem('reservent_active_view', viewId);
    }

    const dashboardViews = [
        'dashboardView', 'eventsGridView', 'myEventsView', 'myTicketsView', 'adminValidatorView',
        'checkoutView', 'adminEventFormView', 'changePasswordView', 'editProfileView',
        'eventAdminDashboardView'
    ];
    if (dashboardViews.includes(viewId)) {
        mainContainer.classList.add('dashboard-mode');
    } else {
        mainContainer.classList.remove('dashboard-mode');
    }

    // Manage brandLogo (visible only when logged out)
    const anonymousViews = ['loginView', 'registerView', 'recoverRequestView', 'recoverResetView'];
    if (anonymousViews.includes(viewId)) {
        brandLogo.classList.remove('hidden');
        mainHeader.classList.add('hidden');
    } else {
        brandLogo.classList.add('hidden');
    }

    // Manage dynamic global header nav states
    if (!anonymousViews.includes(viewId)) {
        if (viewId === 'profileSuccessView') {
            mainHeader.classList.add('hidden');
        } else {
            mainHeader.classList.remove('hidden');

            if (viewId === 'profileConflictView') {
                headerBrand.classList.add('hidden');
                headerBackBtn.classList.remove('hidden');
                headerBackText.textContent = 'Configuración de Cuenta';
                headerNav.classList.add('hidden');
                headerRight.classList.add('hidden');
            } else {
                headerBrand.classList.remove('hidden');
                headerBackBtn.classList.add('hidden');
                headerRight.classList.remove('hidden');

                const mainViews = ['dashboardView', 'eventsGridView', 'myEventsView', 'myTicketsView', 'adminValidatorView', 'checkoutView'];
                if (mainViews.includes(viewId)) {
                    headerAvatar.classList.remove('hidden');
                } else {
                    headerAvatar.classList.add('hidden');
                }

                const navViews = ['dashboardView', 'eventsGridView', 'myEventsView', 'myTicketsView', 'adminValidatorView'];
                if (navViews.includes(viewId)) {
                    headerNav.classList.remove('hidden');
                } else {
                    headerNav.classList.add('hidden');
                }
            }
        }
    }

    // Update active tab classes
    if (navProfile) navProfile.classList.toggle('active', viewId === 'dashboardView');
    if (navEvents) navEvents.classList.toggle('active', viewId === 'eventsGridView');
    if (navMyEvents) navMyEvents.classList.toggle('active', viewId === 'myEventsView');
    if (navMyTickets) navMyTickets.classList.toggle('active', viewId === 'myTicketsView');
    if (navValidator) navValidator.classList.toggle('active', viewId === 'adminValidatorView');

    if (viewId === 'adminValidatorView') {
        if (typeof renderValidatorState === 'function') {
            renderValidatorState('initial');
        }
        if (validationSerialInput) {
            validationSerialInput.value = '';
        }
    }

    // Update dynamic header states based on auth
    updateHeaderUI(viewId);
}

function updateHeaderUI(viewId) {
    const anonymousViews = ['loginView', 'registerView', 'recoverRequestView', 'recoverResetView'];
    if (anonymousViews.includes(viewId)) {
        return;
    }

    const headerAvatarWrapper = headerAvatar ? headerAvatar.parentElement : null;

    if (currentUser) {
        // Authenticated user
        if (btnNavLogin) btnNavLogin.classList.add('hidden');
        if (headerAvatarWrapper) headerAvatarWrapper.classList.remove('hidden');
        if (btnNotifications) btnNotifications.classList.remove('hidden');

        // Manage navigation links
        if (navEvents) navEvents.classList.remove('hidden');
        if (navMyTickets) navMyTickets.classList.remove('hidden');
        if (navProfile) navProfile.classList.remove('hidden');

        updateCreatorNavVisibility(currentUser);
    } else {
        // Guest visitor
        if (btnNavLogin) btnNavLogin.classList.remove('hidden');
        if (headerAvatarWrapper) headerAvatarWrapper.classList.add('hidden');
        if (btnNotifications) btnNotifications.classList.add('hidden');

        // Manage navigation links
        if (navEvents) navEvents.classList.remove('hidden');
        if (navMyEvents) navMyEvents.classList.add('hidden');
        if (navMyTickets) navMyTickets.classList.add('hidden');
        if (navProfile) navProfile.classList.add('hidden');
        if (navValidator) navValidator.classList.add('hidden');
    }
}

async function updateCreatorNavVisibility(user) {
    if (!user) {
        if (navValidator) navValidator.classList.add('hidden');
        if (navMyEvents) navMyEvents.classList.add('hidden');
        return;
    }
    try {
        const response = await fetch(`${BASE_API_URL}/events?include_expired=true&created_by=${user.id}`);
        if (response.ok) {
            const events = await response.json();
            const hasEvents = events.length > 0;
            if (navValidator) {
                if (hasEvents) {
                    navValidator.classList.remove('hidden');
                } else {
                    navValidator.classList.add('hidden');
                }
            }
            if (navMyEvents) {
                if (hasEvents) {
                    navMyEvents.classList.remove('hidden');
                } else {
                    navMyEvents.classList.add('hidden');
                }
            }
        } else {
            if (navValidator) navValidator.classList.add('hidden');
            if (navMyEvents) navMyEvents.classList.add('hidden');
        }
    } catch (e) {
        if (navValidator) navValidator.classList.add('hidden');
        if (navMyEvents) navMyEvents.classList.add('hidden');
    }
}

// ============================================================
// Navigation Listeners — Anonymous Views
// ============================================================
toRegister.addEventListener('click', (e) => {
    e.preventDefault();
    switchView('registerView');
});

toLogin.addEventListener('click', (e) => {
    e.preventDefault();
    switchView('loginView');
});

if (toEventsGuest) {
    toEventsGuest.addEventListener('click', (e) => {
        e.preventDefault();
        loadEventsView();
    });
}

if (toEventsGuestRegister) {
    toEventsGuestRegister.addEventListener('click', (e) => {
        e.preventDefault();
        loadEventsView();
    });
}

if (btnNavLogin) {
    btnNavLogin.addEventListener('click', (e) => {
        e.preventDefault();
        switchView('loginView');
    });
}

// Back links in recover views
document.querySelectorAll('.back-to-login-link').forEach(el => {
    el.addEventListener('click', (e) => {
        e.preventDefault();
        switchView('loginView');
    });
});

// Forgot password link
if (toRecoverRequest) {
    toRecoverRequest.addEventListener('click', (e) => {
        e.preventDefault();
        if (recoverReqEmail) recoverReqEmail.value = '';
        switchView('recoverRequestView');
    });
}

// ============================================================
// Navigation Listeners — Authenticated Views
// ============================================================
backToProfile.addEventListener('click', (e) => {
    e.preventDefault();
    switchView('dashboardView');
});

cancelEditBtn.addEventListener('click', () => switchView('dashboardView'));

backToProfileFromSuccessBtn.addEventListener('click', () => loadDashboard(false, true));

btnTryAgainConflict.addEventListener('click', () => switchView('editProfileView'));

headerBackBtn.addEventListener('click', (e) => {
    e.preventDefault();
    switchView('editProfileView');
});

// Header navigation tabs
let eventFormBackView = 'eventsGridView';
let eventDashboardBackView = 'eventsGridView';

if (navProfile) navProfile.addEventListener('click', (e) => {
    e.preventDefault();
    loadDashboard(false, true);
});
if (navEvents) navEvents.addEventListener('click', (e) => {
    e.preventDefault();
    loadEventsView();
});
if (navMyEvents) navMyEvents.addEventListener('click', (e) => {
    e.preventDefault();
    loadMyEventsView();
});
if (navMyTickets) navMyTickets.addEventListener('click', (e) => {
    e.preventDefault();
    loadMyTickets();
});
if (navValidator) navValidator.addEventListener('click', (e) => {
    e.preventDefault();
    resetValidatorView();
    switchView('adminValidatorView');
});

// Admin buttons: create event
if (adminCreateEventBtn) {
    adminCreateEventBtn.addEventListener('click', () => {
        eventFormBackView = 'eventsGridView';
        openEventForm(null);
    });
}
if (myEventsCreateBtn) {
    myEventsCreateBtn.addEventListener('click', () => {
        eventFormBackView = 'myEventsView';
        openEventForm(null);
    });
}

// Back from event form
if (backToEventsFromForm) {
    backToEventsFromForm.addEventListener('click', (e) => {
        e.preventDefault();
        goBackFromEventForm();
    });
}
if (cancelEventFormBtn) {
    cancelEventFormBtn.addEventListener('click', () => goBackFromEventForm());
}

function goBackFromEventForm() {
    if (eventFormBackView === 'myEventsView') {
        loadMyEventsView();
    } else {
        loadEventsView();
    }
}

// Visual form validation functions & event listeners
function clearFormValidationEffects() {
    const inputs = [
        eventFormName,
        eventFormDescription,
        eventFormBanner,
        eventFormPrice,
        eventFormLocation,
        eventFormStart,
        eventFormEnd,
        eventFormCapacity
    ];
    inputs.forEach(input => {
        if (input) {
            input.classList.remove('input-success', 'input-error');
        }
    });
    const errorSpans = document.querySelectorAll('#eventForm .error-msg');
    errorSpans.forEach(span => {
        span.textContent = '';
        span.style.display = 'none';
    });
    if (saveEventFormBtn) saveEventFormBtn.disabled = false;
}

function validateField(inputEl, errorEl, isValid, errorMessage) {
    if (!inputEl) return isValid;
    if (isValid) {
        inputEl.classList.remove('input-error');
        inputEl.classList.add('input-success');
        if (errorEl) {
            errorEl.textContent = '';
            errorEl.style.display = 'none';
        }
    } else {
        inputEl.classList.remove('input-success');
        inputEl.classList.add('input-error');
        if (errorEl) {
            errorEl.textContent = errorMessage;
            errorEl.style.display = 'block';
        }
    }
    return isValid;
}

function updateBannerPreview(val) {
    if (val && (val.startsWith('data:image/') || val.startsWith('http://') || val.startsWith('https://'))) {
        if (bannerPreviewImg) bannerPreviewImg.src = val;
        if (bannerPreviewWrapper) bannerPreviewWrapper.classList.remove('hidden');
        if (bannerDragZone) bannerDragZone.classList.add('hidden');
    } else {
        if (bannerPreviewImg) bannerPreviewImg.src = '';
        if (bannerPreviewWrapper) bannerPreviewWrapper.classList.add('hidden');
        if (bannerDragZone) bannerDragZone.classList.remove('hidden');
    }
}

function checkFormValidity(showErrors = false) {
    let allValid = true;

    // Validate Name: min 5 chars
    const nameVal = eventFormName ? eventFormName.value.trim() : '';
    const isNameValid = nameVal.length >= 5;
    if (showErrors || isNameValid) {
        validateField(eventFormName, document.getElementById('errFormName'), isNameValid, 'El nombre debe tener al menos 5 caracteres.');
    }
    if (!isNameValid) allValid = false;

    // Validate Description: min 10 chars
    const descVal = eventFormDescription ? eventFormDescription.value.trim() : '';
    const isDescValid = descVal.length >= 10;
    if (showErrors || isDescValid) {
        validateField(eventFormDescription, document.getElementById('errFormDescription'), isDescValid, 'La descripción debe tener al menos 10 caracteres.');
    }
    if (!isDescValid) allValid = false;

    // Validate Location: required
    const locVal = eventFormLocation ? eventFormLocation.value.trim() : '';
    const isLocValid = locVal.length > 0;
    if (showErrors || isLocValid) {
        validateField(eventFormLocation, document.getElementById('errFormLocation'), isLocValid, 'La ubicación o enlace es obligatorio.');
    }
    if (!isLocValid) allValid = false;

    // Validate Capacity: > 0
    const capVal = eventFormCapacity ? parseInt(eventFormCapacity.value, 10) : 0;
    const isCapValid = !isNaN(capVal) && capVal > 0;
    if (showErrors || isCapValid) {
        validateField(eventFormCapacity, document.getElementById('errFormCapacity'), isCapValid, 'La capacidad debe ser mayor a 0.');
    }
    if (!isCapValid) allValid = false;

    // Validate Dates
    const startVal = eventFormStart ? eventFormStart.value : '';
    const endVal = eventFormEnd ? eventFormEnd.value : '';
    let isStartValid = !!startVal;
    let isEndValid = !!endVal;

    if (startVal) {
        const startDate = new Date(startVal);
        const now = new Date();
        const isEdit = eventFormId && eventFormId.value;
        if (!isEdit && startDate <= now) {
            isStartValid = false;
            if (showErrors) {
                validateField(eventFormStart, document.getElementById('errFormStart'), false, 'La fecha de inicio debe ser en el futuro.');
            }
        } else {
            if (showErrors || isStartValid) {
                validateField(eventFormStart, document.getElementById('errFormStart'), true, '');
            }
        }
    } else if (showErrors) {
        validateField(eventFormStart, document.getElementById('errFormStart'), false, 'La fecha de inicio es obligatoria.');
    }

    if (endVal) {
        if (startVal) {
            const startDate = new Date(startVal);
            const endDate = new Date(endVal);
            isEndValid = endDate > startDate;
            if (showErrors || isEndValid) {
                validateField(eventFormEnd, document.getElementById('errFormEnd'), isEndValid, 'La fecha de cierre debe ser posterior a la de inicio.');
            }
        } else {
            if (showErrors) {
                validateField(eventFormEnd, document.getElementById('errFormEnd'), true, '');
            }
        }
    } else if (showErrors) {
        validateField(eventFormEnd, document.getElementById('errFormEnd'), false, 'La fecha de cierre es obligatoria.');
    }

    if (!isStartValid || !isEndValid) allValid = false;

    // Validate Banner URL / File (Mandatory)
    const bannerVal = eventFormBanner ? eventFormBanner.value.trim() : '';
    let isBannerValid = false;
    let bannerErrorMsg = '';

    if (!bannerVal) {
        isBannerValid = false;
        bannerErrorMsg = 'Debes agregar al menos una imagen del evento o artista.';
    } else if (bannerVal.startsWith('data:image/')) {
        // Base64 image uploaded locally
        isBannerValid = true;
    } else {
        // External URL
        try {
            new URL(bannerVal);
            isBannerValid = true;
        } catch (_) {
            isBannerValid = false;
            bannerErrorMsg = 'Por favor ingresa una URL de imagen válida o sube un archivo.';
        }
    }

    if (showErrors || isBannerValid) {
        validateField(eventFormBanner, document.getElementById('errFormBanner'), isBannerValid, bannerErrorMsg);
    }
    if (!isBannerValid) allValid = false;

    // Validate Price (Optional)
    const priceVal = eventFormPrice ? eventFormPrice.value.trim() : '';
    let isPriceValid = true;
    if (priceVal !== '') {
        const priceNum = parseFloat(priceVal);
        isPriceValid = !isNaN(priceNum) && priceNum >= 0;
        if (showErrors || isPriceValid) {
            validateField(eventFormPrice, document.getElementById('errFormPrice'), isPriceValid, 'El precio debe ser un número mayor o igual a 0.');
        }
    } else {
        if (showErrors) {
            validateField(eventFormPrice, document.getElementById('errFormPrice'), true, '');
        }
    }
    if (!isPriceValid) allValid = false;

    if (saveEventFormBtn) {
        saveEventFormBtn.disabled = !allValid;
    }

    return allValid;
}

const formFields = [
    eventFormName, eventFormDescription, eventFormBanner, eventFormPrice,
    eventFormLocation, eventFormStart, eventFormEnd, eventFormCapacity
];
formFields.forEach(field => {
    if (field) {
        field.addEventListener('input', () => checkFormValidity(false));
        field.addEventListener('change', () => checkFormValidity(false));
        field.addEventListener('blur', () => checkFormValidity(true));
    }
});

// Dynamic listener for eventFormBanner typing/pasting to show preview automatically
if (eventFormBanner) {
    eventFormBanner.addEventListener('input', () => {
        const val = eventFormBanner.value.trim();
        updateBannerPreview(val);
        checkFormValidity(false);
    });
}

// Drag & Drop / Local File Upload Implementation
if (bannerDragZone && eventFormBannerFile) {
    bannerDragZone.addEventListener('click', () => {
        eventFormBannerFile.click();
    });
}

if (eventFormBannerFile) {
    eventFormBannerFile.addEventListener('change', (e) => {
        const file = e.target.files[0];
        handleSelectedFile(file);
    });
}

function handleSelectedFile(file) {
    if (!file) return;
    
    // Validate format
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
        showNotification('Formato no permitido. Usa JPG, PNG o WEBP.', false);
        return;
    }
    
    // Validate size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        showNotification('La imagen supera el límite de 5MB.', false);
        return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
        const base64Str = event.target.result;
        
        // Verify image integrity by loading in a temp Image
        const tempImg = new Image();
        tempImg.onload = () => {
            if (eventFormBanner) eventFormBanner.value = base64Str;
            updateBannerPreview(base64Str);
            checkFormValidity(false);
        };
        tempImg.onerror = () => {
            showNotification('La imagen está corrupta o no es válida.', false);
        };
        tempImg.src = base64Str;
    };
    reader.readAsDataURL(file);
}

// Drag & Drop visual feedback handlers
if (bannerDragZone && bannerUploadContainer) {
    ['dragenter', 'dragover'].forEach(eventName => {
        bannerDragZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            bannerUploadContainer.classList.add('drag-over');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        bannerDragZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            bannerUploadContainer.classList.remove('drag-over');
        }, false);
    });

    bannerDragZone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const file = dt.files[0];
        handleSelectedFile(file);
    }, false);
}

// Preview Action buttons
if (btnChangeBanner && eventFormBannerFile) {
    btnChangeBanner.addEventListener('click', (e) => {
        e.stopPropagation();
        eventFormBannerFile.click();
    });
}

if (btnDeleteBanner) {
    btnDeleteBanner.addEventListener('click', (e) => {
        e.stopPropagation();
        if (eventFormBanner) eventFormBanner.value = '';
        if (eventFormBannerFile) eventFormBannerFile.value = '';
        updateBannerPreview('');
        checkFormValidity(false);
    });
}

// Back from checkout
if (backToEventsFromCheckout) {
    backToEventsFromCheckout.addEventListener('click', (e) => {
        e.preventDefault();
        loadEventsView();
    });
}

// Go to events from my tickets empty state
if (goToBuyBtn) {
    goToBuyBtn.addEventListener('click', () => loadEventsView());
}

// ============================================================
// Notifications & Loader
// ============================================================
function showNotification(message, isSuccess = false) {
    // Strip legacy emojis if passed in, for robust clean rendering
    const cleanMessage = message.replace(/[✅❌⚠️]/g, '').trim();
    
    // Modern vector SVGs matching standard designs
    const successIcon = `<svg class="notif-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color: var(--success);"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    const errorIcon = `<svg class="notif-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color: var(--error);"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
    
    notification.innerHTML = `
        <div class="notif-wrapper">
            <div class="notif-icon-container">
                ${isSuccess ? successIcon : errorIcon}
            </div>
            <div class="notif-body">
                <h4 class="notif-title">${isSuccess ? '¡Operación Exitosa!' : 'Atención / Error'}</h4>
                <p class="notif-text" id="notifMessage">${cleanMessage}</p>
            </div>
            <button type="button" class="notif-close-btn" id="btnDismissNotif">×</button>
        </div>
    `;
    notification.className = `notification ${isSuccess ? 'success' : ''}`;
    notification.classList.remove('hidden');
    
    const dismissBtn = notification.querySelector('#btnDismissNotif');
    if (dismissBtn) {
        dismissBtn.addEventListener('click', () => {
            hideNotification();
        });
    }
    
    if (window.notifTimeout) clearTimeout(window.notifTimeout);
    window.notifTimeout = setTimeout(hideNotification, 5000);
}

function hideNotification() {
    notification.classList.add('hidden');
    if (window.notifTimeout) clearTimeout(window.notifTimeout);
}

function setLoader(active) {
    if (active) {
        loader.classList.remove('hidden');
    } else {
        loader.classList.add('hidden');
    }
}

// ============================================================
// Theme Toggler
// ============================================================
const btnThemeToggle = document.getElementById('btnThemeToggle');
const iconSun = btnThemeToggle ? btnThemeToggle.querySelector('.icon-sun') : null;
const iconMoon = btnThemeToggle ? btnThemeToggle.querySelector('.icon-moon') : null;

function applyTheme(theme, transition = false) {
    if (iconSun) iconSun.classList.remove('hidden');
    if (iconMoon) iconMoon.classList.remove('hidden');

    if (transition) {
        document.body.classList.add('theme-transitioning');
    }

    if (theme === 'light') {
        document.body.classList.add('light-theme');
    } else {
        document.body.classList.remove('light-theme');
    }

    if (transition) {
        setTimeout(() => {
            document.body.classList.remove('theme-transitioning');
        }, 850);
    }
}

if (btnThemeToggle) {
    btnThemeToggle.addEventListener('click', () => {
        const isLight = document.body.classList.contains('light-theme');
        const newTheme = isLight ? 'dark' : 'light';
        localStorage.setItem('reservent_theme', newTheme);
        applyTheme(newTheme, true);
    });
}

// ============================================================
// Feature Toasts for Inactive/Premium Features
// ============================================================
function showFeatureToast(featureName) {
    showNotification(`La funcionalidad de "${featureName}" está en desarrollo.`, false);
}

deleteAccountBtn.addEventListener('click', () => {
    // Show a proper confirmation modal instead of a basic confirm
    openDeleteAccountConfirmation();
});
changePasswordBtn.addEventListener('click', () => switchView('changePasswordView'));

function openDeleteAccountConfirmation() {
    // Create a premium confirmation modal inline
    const existing = document.getElementById('deleteConfirmModal');
    if (existing) { existing.remove(); }

    const modal = document.createElement('div');
    modal.id = 'deleteConfirmModal';
    modal.style.cssText = `
        position: fixed; inset: 0; background: rgba(0,0,0,0.75); z-index: 9999;
        display: flex; align-items: center; justify-content: center; padding: 1.5rem;
        backdrop-filter: blur(4px); animation: fadeInOverlay 0.2s ease;
    `;
    modal.innerHTML = `
        <div style="
            background: var(--card-bg, rgba(13,17,23,0.95)); border: 1px solid rgba(239,68,68,0.4);
            border-radius: 20px; padding: 2rem; max-width: 420px; width: 100%;
            box-shadow: var(--shadow-premium, 0 20px 60px rgba(0,0,0,0.5));
            animation: scaleInModal 0.25s cubic-bezier(0.16,1,0.3,1);
        ">
            <div style="text-align:center; margin-bottom: 1.5rem;">
                <div style="margin-bottom:0.75rem; display: flex; justify-content: center;">
                    <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                        <line x1="12" y1="9" x2="12" y2="13"></line>
                        <line x1="12" y1="17" x2="12.01" y2="17"></line>
                    </svg>
                </div>
                <h3 style="font-size:1.2rem; font-weight:700; color:var(--text-main, #f8fafc); margin-bottom:0.5rem;">Eliminar Cuenta</h3>
                <p style="font-size:0.9rem; color:var(--text-muted, #94a3b8); line-height:1.5;">Esta acción es <strong style='color:#ef4444'>permanente e irreversible</strong>. Todos tus datos, reservas y tickets serán eliminados definitivamente.</p>
            </div>
            <div style="display:flex; gap:0.75rem; justify-content:center;">
                <button id="cancelDeleteBtn" style="flex:1; padding:0.75rem; border:1px solid var(--border-color, rgba(255,255,255,0.1)); border-radius:10px; background:transparent; color:var(--text-muted, #94a3b8); font-weight:600; cursor:pointer; font-size:0.9rem; font-family:inherit;">Cancelar</button>
                <button id="confirmDeleteBtn" style="flex:1; padding:0.75rem; border:none; border-radius:10px; background:linear-gradient(135deg,#ef4444,#b91c1c); color:#fff; font-weight:700; cursor:pointer; font-size:0.9rem; font-family:inherit;">Eliminar Cuenta</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('#cancelDeleteBtn').addEventListener('click', () => modal.remove());
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
    modal.querySelector('#confirmDeleteBtn').addEventListener('click', async () => {
        const token = localStorage.getItem('reservent_token');
        if (!token) { logout(); modal.remove(); return; }
        modal.querySelector('#confirmDeleteBtn').textContent = 'Eliminando...';
        modal.querySelector('#confirmDeleteBtn').disabled = true;
        try {
            const response = await fetch(`${API_URL}/me`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok || response.status === 204) {
                modal.remove();
                showNotification('Cuenta eliminada correctamente. Hasta luego.', true);
                setTimeout(() => logout(), 2000);
            } else {
                const data = await response.json().catch(() => ({}));
                showNotification(data.detail || 'No se pudo eliminar la cuenta en este momento.', false);
                modal.remove();
            }
        } catch {
            showNotification('Error de conexión. Intenta de nuevo.', false);
            modal.remove();
        }
    });
}

// ============================================================
// Auth: Register (RF_01)
// ============================================================
registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirm').value;

    if (password !== confirmPassword) {
        showNotification('Las contraseñas no coinciden', false);
        return;
    }

    setLoader(true);
    try {
        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password, confirm_password: confirmPassword })
        });
        const data = await response.json();
        if (response.ok) {
            showNotification('Registro exitoso. Redirigiendo al inicio de sesión...', true);
            setTimeout(() => {
                document.getElementById('loginEmail').value = email;
                switchView('loginView');
            }, 2000);
        } else {
            if (data.detail && Array.isArray(data.detail)) {
                showNotification(data.detail[0].msg, false);
            } else {
                showNotification(data.detail || 'Error al crear la cuenta', false);
            }
        }
    } catch (error) {
        showNotification('Error de conexión con el servidor', false);
    } finally {
        setLoader(false);
    }
});

// ============================================================
// Auth: Login (RF_02)
// ============================================================
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    setLoader(true);
    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await response.json();
        if (response.ok) {
            localStorage.setItem('reservent_token', data.access_token);
            loadDashboard(true);
        } else {
            showNotification(data.detail || 'Credenciales incorrectas', false);
        }
    } catch (error) {
        showNotification('Error de conexión con el servidor', false);
    } finally {
        setLoader(false);
    }
});

// ============================================================
// Auth: Load Dashboard (RF_02 / Post Login)
// ============================================================
async function loadDashboard(goToEvents = false, forceProfile = false) {
    const token = localStorage.getItem('reservent_token');
    if (!token) { logout(); return; }
    setLoader(true);
    try {
        const response = await fetch(`${API_URL}/me`, {
            method: 'GET',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
            const user = await response.json();
            currentUser = user;
            renderDashboard(user);
            
            // Connect to WebSocket real-time notification bus instantly
            if (window.notificationManager) {
                window.notificationManager.connect(token);
                window.notificationManager.loadHistory(token);
            }
            
            if (forceProfile) {
                switchView('dashboardView');
            } else {
                const savedView = localStorage.getItem('reservent_active_view');
                const anonymousViews = ['loginView', 'registerView', 'recoverRequestView', 'recoverResetView'];
                
                if (savedView && !anonymousViews.includes(savedView)) {
                    restoreSavedView(savedView);
                } else if (goToEvents) {
                    loadEventsView();
                } else {
                    switchView('dashboardView');
                }
            }
        } else {
            if (response.status === 401 || response.status === 403) {
                logout();
            } else {
                showNotification('Error al conectar con el servidor', false);
            }
        }
    } catch (error) {
        console.error('Error fetching profile:', error);
        showNotification('Error de conexión. Trabajando en modo offline.', false);
        
        if (forceProfile) {
            switchView('dashboardView');
        } else {
            const savedView = localStorage.getItem('reservent_active_view');
            if (savedView) {
                restoreSavedView(savedView);
            } else {
                loadEventsView();
            }
        }
    } finally {
        setLoader(false);
    }
}

async function restoreSavedView(savedView) {
    if (savedView === 'eventsGridView') {
        loadEventsView();
    } else if (savedView === 'myTicketsView') {
        loadMyTickets();
    } else if (savedView === 'eventAdminDashboardView') {
        const eventId = localStorage.getItem('reservent_admin_event_id');
        if (eventId) {
            openEventAdminDashboard(eventId);
        } else {
            loadEventsView();
        }
    } else if (savedView === 'checkoutView') {
        const eventId = localStorage.getItem('reservent_checkout_event_id');
        if (eventId) {
            openCheckout(eventId);
        } else {
            loadEventsView();
        }
    } else if (savedView === 'adminEventFormView') {
        const eventId = localStorage.getItem('reservent_form_event_id');
        if (eventId) {
            openEventForm(eventId);
        } else {
            openEventForm();
        }
    } else if (savedView === 'myEventsView') {
        loadMyEventsView();
    } else {
        // For other views: dashboardView, adminValidatorView, changePasswordView, editProfileView
        switchView(savedView);
    }
}

function renderDashboard(user) {
    profileHeaderName.textContent = user.name;
    profileHeaderEmail.textContent = user.email;
    profileFullName.textContent = user.name;
    profileEmail.textContent = user.email;

    const roles = { 'admin': 'Administrador', 'user': 'Usuario' };
    const roleLabel = roles[user.role.toLowerCase()] || user.role;
    profileRole.textContent = roleLabel;

    const initials = user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    userAvatar.textContent = initials;
    headerAvatar.textContent = initials;

    // Cache details in localStorage for synchronous cross-view rendering
    localStorage.setItem('reservent_user_id', user.id);
    localStorage.setItem('reservent_user_name', user.name);
    localStorage.setItem('reservent_user_email', user.email);
    localStorage.setItem('reservent_user_role', user.role);
    localStorage.setItem('reservent_user_initials', initials);


    // Update avatar dropdown with real user info
    const dropdownAvatarInitials = document.getElementById('dropdownAvatarInitials');
    const dropdownUserName = document.getElementById('dropdownUserName');
    const dropdownUserEmail = document.getElementById('dropdownUserEmail');
    if (dropdownAvatarInitials) dropdownAvatarInitials.textContent = initials;
    if (dropdownUserName) dropdownUserName.textContent = user.name;
    if (dropdownUserEmail) dropdownUserEmail.textContent = user.email;

    // Update admin badge in dropdown if applicable
    const isAdmin = user.role.toLowerCase() === 'admin';
    const existingBadge = document.getElementById('ddAdminBadge');
    if (isAdmin && !existingBadge) {
        const dropdownProfileHeader = document.querySelector('.dropdown-profile-header');
        if (dropdownProfileHeader) {
            const badge = document.createElement('span');
            badge.id = 'ddAdminBadge';
            badge.style.cssText = 'display:inline-block;background:linear-gradient(135deg,#8b5cf6,#7c3aed);color:#fff;font-size:0.65rem;font-weight:700;padding:0.2rem 0.5rem;border-radius:20px;letter-spacing:0.5px;margin-top:0.25rem;';
            badge.textContent = 'ADMIN';
            const userInfo = dropdownProfileHeader.querySelector('.dropdown-user-info');
            if (userInfo) userInfo.appendChild(badge);
        }
    } else if (!isAdmin && existingBadge) {
        existingBadge.remove();
    }

    if (user.created_at) {
        const date = new Date(user.created_at);
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        profileRegisterDate.textContent = date.toLocaleDateString('es-ES', options);
    } else {
        profileRegisterDate.textContent = 'No disponible';
    }

    // Show/hide creator-only or admin-only nav tab based on event ownership
    updateCreatorNavVisibility(user);

    // Update ticket preview with real user data
    const ticketHolderName = document.getElementById('ticketHolderName');
    const ticketHolderEmail = document.getElementById('ticketHolderEmail');
    if (ticketHolderName) ticketHolderName.textContent = user.name;
    if (ticketHolderEmail) ticketHolderEmail.textContent = user.email;
}

// ============================================================
// Auth: Logout
// ============================================================
function logout() {
    localStorage.removeItem('reservent_token');
    localStorage.removeItem('reservent_active_view');
    localStorage.removeItem('reservent_admin_event_id');
    localStorage.removeItem('reservent_checkout_event_id');
    localStorage.removeItem('reservent_form_event_id');
    localStorage.removeItem('reservent_user_id');
    localStorage.removeItem('reservent_user_name');
    localStorage.removeItem('reservent_user_email');
    localStorage.removeItem('reservent_user_role');
    localStorage.removeItem('reservent_user_initials');
    currentUser = null;
    if (window.notificationManager) {
        window.notificationManager.disconnect();
    }
    loginForm.reset();
    registerForm.reset();
    loadEventsView();
}

// Dropdowns and UI action handlers
if (headerAvatar) {
    headerAvatar.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = avatarDropdown.classList.contains('hidden');
        
        // Hide others
        if (notificationDropdown) {
            notificationDropdown.classList.add('hidden');
            if (btnNotifications) btnNotifications.classList.remove('active-glow');
        }
        
        if (isHidden) {
            avatarDropdown.classList.remove('hidden');
            headerAvatar.classList.add('active-glow');
            GlobalOverlayManager.show('avatar', true); // Elevate header
        } else {
            avatarDropdown.classList.add('hidden');
            headerAvatar.classList.remove('active-glow');
            GlobalOverlayManager.hide();
        }
    });
}

if (btnNotifications) {
    btnNotifications.addEventListener('click', (e) => {
        e.stopPropagation();
        // Hide others
        if (avatarDropdown) {
            avatarDropdown.classList.add('hidden');
            if (headerAvatar) headerAvatar.classList.remove('active-glow');
        }
        
        if (notificationDropdown) {
            const isHidden = notificationDropdown.classList.contains('hidden');
            if (isHidden) {
                notificationDropdown.classList.remove('hidden');
                btnNotifications.classList.remove('bell-bounce');
                btnNotifications.classList.add('active-glow');
                GlobalOverlayManager.show('notification', true); // Elevate header
                
                // Fetch fresh notifications from the backend when opened
                const token = localStorage.getItem('reservent_token');
                if (token && window.notificationManager) {
                    window.notificationManager.loadHistory(token);
                }
            } else {
                notificationDropdown.classList.add('hidden');
                btnNotifications.classList.remove('active-glow');
                GlobalOverlayManager.hide();
            }
        }
    });
}

// Click outside to close dropdowns
document.addEventListener('click', (e) => {
    let closedAny = false;
    if (avatarDropdown && !avatarDropdown.contains(e.target) && e.target !== headerAvatar && !avatarDropdown.classList.contains('hidden')) {
        avatarDropdown.classList.add('hidden');
        if (headerAvatar) headerAvatar.classList.remove('active-glow');
        closedAny = true;
    }
    if (notificationDropdown && !notificationDropdown.contains(e.target) && !btnNotifications.contains(e.target) && !notificationDropdown.classList.contains('hidden')) {
        notificationDropdown.classList.add('hidden');
        if (btnNotifications) btnNotifications.classList.remove('active-glow');
        closedAny = true;
    }
    if (closedAny && GlobalOverlayManager.activeComponent !== 'help' && GlobalOverlayManager.activeComponent !== 'mobileNav') {
        GlobalOverlayManager.hide();
    }
});

// ESC key to close modal/dropdowns
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (avatarDropdown) {
            avatarDropdown.classList.add('hidden');
            if (headerAvatar) headerAvatar.classList.remove('active-glow');
        }
        if (notificationDropdown) {
            notificationDropdown.classList.add('hidden');
            if (btnNotifications) btnNotifications.classList.remove('active-glow');
        }
        if (helpCenterModal) helpCenterModal.classList.add('hidden');
    }
});

// Dropdown item bindings
const ddMyProfile = document.getElementById('ddMyProfile');
if (ddMyProfile) {
    ddMyProfile.addEventListener('click', (e) => {
        e.preventDefault();
        if (avatarDropdown) avatarDropdown.classList.add('hidden');
        if (headerAvatar) headerAvatar.classList.remove('active-glow');
        loadDashboard(false, true);
    });
}

const ddConfig = document.getElementById('ddConfig');
if (ddConfig) {
    ddConfig.addEventListener('click', (e) => {
        e.preventDefault();
        if (avatarDropdown) avatarDropdown.classList.add('hidden');
        if (headerAvatar) headerAvatar.classList.remove('active-glow');
        openConfigPanel();
    });
}

function openConfigPanel() {
    const existing = document.getElementById('configModal');
    if (existing) { existing.remove(); }

    const savedNotifs = localStorage.getItem('reservent_notifs') !== 'false';
    const userName = currentUser ? currentUser.name : 'Usuario';
    const userEmail = currentUser ? currentUser.email : '';

    const modal = document.createElement('div');
    modal.id = 'configModal';
    modal.style.cssText = `
        position: fixed; inset: 0; background: rgba(0,0,0,0.72); z-index: 9998;
        display: flex; align-items: center; justify-content: center; padding: 1.5rem;
        backdrop-filter: blur(8px); animation: fadeInOverlay 0.2s ease;
    `;
    modal.innerHTML = `
        <div style="
            background: var(--surface, rgba(13,17,23,0.98));
            border: 1px solid var(--modal-border, rgba(255,255,255,0.08));
            border-radius: 20px;
            width: 100%; max-width: 520px;
            max-height: 90vh;
            display: flex; flex-direction: column;
            box-shadow: 0 24px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04);
            animation: scaleInModal 0.25s cubic-bezier(0.16,1,0.3,1);
            overflow: hidden;
        ">

            <!-- Header -->
            <div style="display:flex; justify-content:space-between; align-items:center; padding:1.25rem 1.5rem; border-bottom:1px solid var(--modal-border, rgba(255,255,255,0.07)); flex-shrink:0;">
                <div style="display:flex; align-items:center; gap:0.75rem;">
                    <div style="width:36px;height:36px;border-radius:10px;background:linear-gradient(135deg,rgba(139,92,246,0.25),rgba(139,92,246,0.12));display:flex;align-items:center;justify-content:center;">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="#8b5cf6" width="18" height="18"><path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
                    </div>
                    <div>
                        <h3 style="font-size:1rem; font-weight:700; color:var(--text-main,#f8fafc); margin:0;">Configuración</h3>
                        <p style="font-size:0.75rem; color:var(--text-muted,#64748b); margin:0;">Gestiona tu cuenta y preferencias</p>
                    </div>
                </div>
                <button id="closeConfigBtn" style="background:rgba(255,255,255,0.06);border:1px solid var(--modal-border, rgba(255,255,255,0.08));color:var(--text-muted,#64748b);font-size:1.1rem;cursor:pointer;padding:0.35rem 0.6rem;border-radius:8px;line-height:1;transition:all 0.15s;" onmouseover="this.style.background='rgba(255,255,255,0.12)'" onmouseout="this.style.background='rgba(255,255,255,0.06)'">×</button>
            </div>

            <!-- Scrollable body -->
            <div style="padding:1.25rem 1.5rem; overflow-y:auto; display:flex; flex-direction:column; gap:1.5rem; flex:1;">

                <!-- SECTION: Cuenta -->
                <section>
                    <h4 style="font-size:0.7rem; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:var(--text-muted,#64748b); margin:0 0 0.75rem 0;">Cuenta</h4>
                    <div style="display:flex; flex-direction:column; gap:0.5rem;">

                        <!-- Edit Profile -->
                        <button id="cfgEditProfileBtn" class="cfg-row-btn" style="display:flex;align-items:center;gap:0.85rem;padding:0.9rem 1rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);border-radius:12px;cursor:pointer;width:100%;text-align:left;transition:all 0.15s;">
                            <div style="width:36px;height:36px;border-radius:10px;background:rgba(139,92,246,0.12);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="#a78bfa" width="16" height="16"><path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" /></svg>
                            </div>
                            <div style="flex:1;">
                                <div style="font-size:0.875rem;font-weight:600;color:var(--text-main,#f8fafc);">Editar información personal</div>
                                <div style="font-size:0.75rem;color:var(--text-muted,#64748b);margin-top:0.1rem;">${userName} • ${userEmail}</div>
                            </div>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="#475569" width="14" height="14"><path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" /></svg>
                        </button>

                        <!-- Change Password -->
                        <button id="cfgChangePwdBtn" class="cfg-row-btn" style="display:flex;align-items:center;gap:0.85rem;padding:0.9rem 1rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);border-radius:12px;cursor:pointer;width:100%;text-align:left;transition:all 0.15s;">
                            <div style="width:36px;height:36px;border-radius:10px;background:rgba(59,130,246,0.12);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="#60a5fa" width="16" height="16"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" /></svg>
                            </div>
                            <div style="flex:1;">
                                <div style="font-size:0.875rem;font-weight:600;color:var(--text-main,#f8fafc);">Cambiar contraseña</div>
                                <div style="font-size:0.75rem;color:var(--text-muted,#64748b);margin-top:0.1rem;">Actualiza tu clave de acceso de forma segura</div>
                            </div>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="#475569" width="14" height="14"><path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" /></svg>
                        </button>

                        <!-- Notifications Toggle -->
                        <div style="display:flex;align-items:center;gap:0.85rem;padding:0.9rem 1rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);border-radius:12px;">
                            <div style="width:36px;height:36px;border-radius:10px;background:rgba(16,185,129,0.12);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="#34d399" width="16" height="16"><path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.84 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" /></svg>
                            </div>
                            <div style="flex:1;">
                                <div style="font-size:0.875rem;font-weight:600;color:var(--text-main,#f8fafc);">Notificaciones del sistema</div>
                                <div style="font-size:0.75rem;color:var(--text-muted,#64748b);margin-top:0.1rem;">Alertas de reservas y eventos importantes</div>
                            </div>
                            <label style="position:relative;display:inline-block;width:42px;height:23px;cursor:pointer;flex-shrink:0;">
                                <input type="checkbox" id="configNotifsToggle" style="opacity:0;width:0;height:0;" ${savedNotifs ? 'checked' : ''}>
                                <span id="configNotifsSlider" style="position:absolute;inset:0;border-radius:23px;background:${savedNotifs ? '#8b5cf6' : 'rgba(255,255,255,0.1)'};transition:background 0.2s;"></span>
                                <span id="configNotifsKnob" style="position:absolute;top:2.5px;left:${savedNotifs ? '21px' : '2.5px'};width:18px;height:18px;border-radius:50%;background:#fff;transition:left 0.2s;box-shadow:0 1px 4px rgba(0,0,0,0.3);"></span>
                            </label>
                        </div>

                    </div>
                </section>

                <!-- SECTION: Seguridad -->
                <section>
                    <h4 style="font-size:0.7rem; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:var(--text-muted,#64748b); margin:0 0 0.75rem 0;">Seguridad</h4>
                    <div style="display:flex; flex-direction:column; gap:0.5rem;">

                        <!-- Session Info -->
                        <div style="display:flex;align-items:center;gap:0.85rem;padding:0.9rem 1rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);border-radius:12px;">
                            <div style="width:36px;height:36px;border-radius:10px;background:rgba(245,158,11,0.12);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fbbf24" width="16" height="16"><path stroke-linecap="round" stroke-linejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0H3" /></svg>
                            </div>
                            <div style="flex:1;">
                                <div style="font-size:0.875rem;font-weight:600;color:var(--text-main,#f8fafc);">Sesión activa</div>
                                <div style="font-size:0.75rem;color:var(--text-muted,#64748b);margin-top:0.1rem;">Este dispositivo • Región Latinoamérica</div>
                            </div>
                            <span style="font-size:0.7rem;font-weight:600;padding:0.25rem 0.6rem;border-radius:20px;background:rgba(16,185,129,0.12);color:#34d399;border:1px solid rgba(16,185,129,0.2);">Activa</span>
                        </div>

                        <!-- Verification -->
                        <div style="display:flex;align-items:center;gap:0.85rem;padding:0.9rem 1rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);border-radius:12px;">
                            <div style="width:36px;height:36px;border-radius:10px;background:rgba(139,92,246,0.12);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="#a78bfa" width="16" height="16"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" /></svg>
                            </div>
                            <div style="flex:1;">
                                <div style="font-size:0.875rem;font-weight:600;color:var(--text-main,#f8fafc);">Verificación de acceso</div>
                                <div style="font-size:0.75rem;color:var(--text-muted,#64748b);margin-top:0.1rem;">Autenticación vía correo electrónico habilitada</div>
                            </div>
                            <span style="font-size:0.7rem;font-weight:600;padding:0.25rem 0.6rem;border-radius:20px;background:rgba(16,185,129,0.12);color:#34d399;border:1px solid rgba(16,185,129,0.2);">Activa</span>
                        </div>

                    </div>
                </section>

                <!-- SECTION: Preferencias -->
                <section>
                    <h4 style="font-size:0.7rem; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:var(--text-muted,#64748b); margin:0 0 0.75rem 0;">Preferencias</h4>
                    <div style="display:flex; flex-direction:column; gap:0.5rem;">

                        <!-- Language -->
                        <div style="display:flex;align-items:center;gap:0.85rem;padding:0.9rem 1rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);border-radius:12px;">
                            <div style="width:36px;height:36px;border-radius:10px;background:rgba(59,130,246,0.12);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="#60a5fa" width="16" height="16"><path stroke-linecap="round" stroke-linejoin="round" d="m10.5 21 5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 0 1 6-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 0 1-3.827-5.802" /></svg>
                            </div>
                            <div style="flex:1;">
                                <div style="font-size:0.875rem;font-weight:600;color:var(--text-main,#f8fafc);">Idioma</div>
                                <div style="font-size:0.75rem;color:var(--text-muted,#64748b);margin-top:0.1rem;">Español (Latinoamérica)</div>
                            </div>
                            <span style="font-size:0.72rem;color:var(--text-muted,#64748b);">ES</span>
                        </div>

                        <!-- Accessibility -->
                        <div style="display:flex;align-items:center;gap:0.85rem;padding:0.9rem 1rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);border-radius:12px;">
                            <div style="width:36px;height:36px;border-radius:10px;background:rgba(16,185,129,0.12);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="#34d399" width="16" height="16"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
                            </div>
                            <div style="flex:1;">
                                <div style="font-size:0.875rem;font-weight:600;color:var(--text-main,#f8fafc);">Accesibilidad</div>
                                <div style="font-size:0.75rem;color:var(--text-muted,#64748b);margin-top:0.1rem;">Alto contraste, texto legible habilitado</div>
                            </div>
                            <span style="font-size:0.72rem;color:var(--text-muted,#64748b);">Predeterminado</span>
                        </div>

                    </div>
                </section>

                <!-- SECTION: Zona de peligro -->
                <section>
                    <h4 style="font-size:0.7rem; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:#ef4444; margin:0 0 0.75rem 0; opacity:0.8;">Zona de peligro</h4>
                    <button id="configDeleteBtn" style="display:flex;align-items:center;gap:0.85rem;padding:0.9rem 1rem;background:rgba(239,68,68,0.05);border:1px solid rgba(239,68,68,0.15);border-radius:12px;cursor:pointer;width:100%;text-align:left;transition:all 0.15s;">
                        <div style="width:36px;height:36px;border-radius:10px;background:rgba(239,68,68,0.12);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="#ef4444" width="16" height="16"><path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" /></svg>
                        </div>
                        <div style="flex:1;">
                            <div style="font-size:0.875rem;font-weight:600;color:#ef4444;">Eliminar cuenta</div>
                            <div style="font-size:0.75rem;color:var(--text-muted,#64748b);margin-top:0.1rem;">Acción permanente e irreversible</div>
                        </div>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="#ef4444" width="14" height="14"><path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" /></svg>
                    </button>
                </section>

            </div>
        </div>
    `;
    document.body.appendChild(modal);

    // Close handlers
    modal.querySelector('#closeConfigBtn').addEventListener('click', () => modal.remove());
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });

    // Edit profile
    modal.querySelector('#cfgEditProfileBtn').addEventListener('click', () => {
        modal.remove();
        if (editNameInput && currentUser) editNameInput.value = currentUser.name;
        if (editEmailInput && currentUser) editEmailInput.value = currentUser.email;
        switchView('editProfileView');
    });

    // Change password
    modal.querySelector('#cfgChangePwdBtn').addEventListener('click', () => {
        modal.remove();
        switchView('changePasswordView');
    });

    // Notifications toggle
    const notifsToggle = modal.querySelector('#configNotifsToggle');
    const notifsSlider = modal.querySelector('#configNotifsSlider');
    const notifsKnob = modal.querySelector('#configNotifsKnob');
    if (notifsToggle) {
        notifsToggle.addEventListener('change', () => {
            const enabled = notifsToggle.checked;
            localStorage.setItem('reservent_notifs', String(enabled));
            notifsSlider.style.background = enabled ? '#8b5cf6' : 'rgba(255,255,255,0.1)';
            notifsKnob.style.left = enabled ? '21px' : '2.5px';
        });
    }

    // Delete account
    modal.querySelector('#configDeleteBtn').addEventListener('click', () => {
        modal.remove();
        openDeleteAccountConfirmation();
    });

    // Hover effect on row buttons
    modal.querySelectorAll('.cfg-row-btn').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.background = 'rgba(255,255,255,0.06)';
            btn.style.borderColor = 'rgba(255,255,255,0.1)';
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.background = 'rgba(255,255,255,0.03)';
            btn.style.borderColor = 'rgba(255,255,255,0.06)';
        });
    });
}

const ddHelpCenter = document.getElementById('ddHelpCenter');
if (ddHelpCenter) {
    ddHelpCenter.addEventListener('click', (e) => {
        e.preventDefault();
        if (avatarDropdown) avatarDropdown.classList.add('hidden');
        openHelpCenter();
    });
}

const ddLogout = document.getElementById('ddLogout');
if (ddLogout) {
    ddLogout.addEventListener('click', (e) => {
        e.preventDefault();
        if (avatarDropdown) avatarDropdown.classList.add('hidden');
        if (headerAvatar) headerAvatar.classList.remove('active-glow');
        logout();
    });
}

// Help Center Modal & Form Handling
function openHelpCenter() {
    GlobalOverlayManager.show('help', false);
    if (helpCenterModal) {
        helpCenterModal.classList.remove('hidden');
        void helpCenterModal.offsetWidth;
        helpCenterModal.classList.add('show');
    }
    const btnHelp = document.getElementById('btnHelp');
    if (btnHelp) btnHelp.classList.add('active-glow');
    if (helpSearchInput) {
        helpSearchInput.value = '';
        const event = new Event('input');
        helpSearchInput.dispatchEvent(event);
    }
    if (supportForm) {
        supportForm.reset();
        supportForm.classList.remove('hidden');
    }
    if (supportSuccessMsg) supportSuccessMsg.classList.add('hidden');
    
    // Close FAQ items
    if (faqAccordion) {
        const details = faqAccordion.querySelectorAll('details');
        details.forEach(d => d.removeAttribute('open'));
    }
}

function closeHelpCenter() {
    if (GlobalOverlayManager.activeComponent === 'help') {
        GlobalOverlayManager.hide();
    }
    if (helpCenterModal) {
        helpCenterModal.classList.remove('show');
        setTimeout(() => {
            helpCenterModal.classList.add('hidden');
        }, 280);
    }
    const btnHelp = document.getElementById('btnHelp');
    if (btnHelp) btnHelp.classList.remove('active-glow');
}

if (btnCloseHelpCenter) {
    btnCloseHelpCenter.addEventListener('click', closeHelpCenter);
}

// Custom Select Dropdown logic for Support Subject
const customSelectWrapper = document.getElementById('customSelectWrapper');
const customSelectTrigger = document.getElementById('customSelectTrigger');
const customOptionsDropdown = document.getElementById('customOptionsDropdown');
const supportSubject = document.getElementById('supportSubject');

if (customSelectTrigger && customOptionsDropdown && supportSubject) {
    // Open/Close Dropdown on trigger click
    customSelectTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = !customOptionsDropdown.classList.contains('hidden');
        if (isOpen) {
            customOptionsDropdown.classList.add('hidden');
            customSelectTrigger.classList.remove('active');
            if (customSelectWrapper) customSelectWrapper.classList.remove('active');
        } else {
            customOptionsDropdown.classList.remove('hidden');
            customSelectTrigger.classList.add('active');
            if (customSelectWrapper) customSelectWrapper.classList.add('active');
        }
    });

    // Option Selection
    const customOptions = customOptionsDropdown.querySelectorAll('.custom-option');
    customOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            const value = option.getAttribute('data-value');
            const text = option.textContent;

            // Update native select and trigger event
            supportSubject.value = value;
            supportSubject.dispatchEvent(new Event('change'));

            // Update visual trigger text
            const triggerSpan = customSelectTrigger.querySelector('span');
            if (triggerSpan) {
                triggerSpan.textContent = text;
            }

            // Update selected class
            customOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');

            // Close dropdown
            customOptionsDropdown.classList.add('hidden');
            customSelectTrigger.classList.remove('active');
            if (customSelectWrapper) customSelectWrapper.classList.remove('active');
        });
    });

    // Close on click outside select component
    document.addEventListener('click', (e) => {
        if (customSelectWrapper && !customSelectWrapper.contains(e.target)) {
            customOptionsDropdown.classList.add('hidden');
            customSelectTrigger.classList.remove('active');
            customSelectWrapper.classList.remove('active');
        }
    });

    // Sync on form reset
    if (supportForm) {
        supportForm.addEventListener('reset', () => {
            const triggerSpan = customSelectTrigger.querySelector('span');
            if (triggerSpan) {
                triggerSpan.textContent = 'Seleccione un asunto...';
            }
            customSelectTrigger.classList.remove('active');
            if (customSelectWrapper) customSelectWrapper.classList.remove('active');
            customOptionsDropdown.classList.add('hidden');
            customOptions.forEach(opt => opt.classList.remove('selected'));
        });
    }
}

// Close when clicking outside the drawer
document.addEventListener('click', (e) => {
    const btnHelp = document.getElementById('btnHelp');
    if (helpCenterModal && helpCenterModal.classList.contains('show')) {
        if (!helpCenterModal.contains(e.target) && btnHelp && !btnHelp.contains(e.target)) {
            closeHelpCenter();
        }
    }
});

if (btnHelp) {
    btnHelp.addEventListener('click', () => {
        openHelpCenter();
    });
}

if (helpSearchInput) {
    helpSearchInput.addEventListener('input', debounce(() => {
        const query = helpSearchInput.value.toLowerCase().trim();
        if (faqAccordion) {
            const faqItems = faqAccordion.querySelectorAll('.faq-item');
            faqItems.forEach(item => {
                const question = item.querySelector('.faq-question').textContent.toLowerCase();
                const answer = item.querySelector('.faq-answer').textContent.toLowerCase();
                if (question.includes(query) || answer.includes(query)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        }
    }, 250));
}

if (supportForm) {
    supportForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (supportForm) supportForm.classList.add('hidden');
        if (supportSuccessMsg) supportSuccessMsg.classList.remove('hidden');
        if (window.notificationManager) {
            window.notificationManager.showToast({
                title: 'Soporte Técnico',
                message: 'Tu ticket de ayuda ha sido recibido. Uno de nuestros asesores VIP te contactará a la brevedad.'
            });
        }
    });
}

// ============================================================
// Legacy Notification System Removed
// ============================================================
// ============================================================
// Password Recovery (RF_03)
// ============================================================

// Step 1: request recovery code
if (recoverRequestForm) {
    recoverRequestForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = recoverReqEmail.value.trim();
        if (!email || !email.includes('@')) {
            showNotification('Por favor ingresa un correo electrónico válido', false);
            return;
        }
        setLoader(true);
        try {
            const response = await fetch(`${API_URL}/recover-password/request`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || data.detail || 'No se pudo enviar el código');
            }
            
            // Extract sandbox code if present
            let sandboxCode = null;
            if (data && data.detail) {
                const match = data.detail.match(/\[SANDBOX_CODE:\s*(\d{6})\]/);
                if (match) {
                    sandboxCode = match[1];
                }
            }
            
            // Show success message since the backend validated the email
            showNotification(
                'Código de recuperación enviado. Revisa tu bandeja de entrada.',
                true
            );
            passwordRecoveryEmail = email.toLowerCase();
            
            if (sandboxCode) {
                setTimeout(() => {
                    triggerSandboxMailNotification(email, sandboxCode);
                }, 1000);
            }
            
            setTimeout(() => switchView('recoverResetView'), 2500);
        } catch (error) {
            showNotification(error.message || 'Error de conexión con el servidor de recuperación', false);
        } finally {
            setLoader(false);
        }
    });
}

// Real-time validation for password reset checklist
function validateRCInputs() {
    if (!recoverNewPassword) return;
    const newPass = recoverNewPassword.value;
    const confirmPass = recoverConfirmPassword ? recoverConfirmPassword.value : '';
    const checks = {
        length: newPass.length >= 8,
        upper: /[A-Z]/.test(newPass),
        lower: /[a-z]/.test(newPass),
        number: /[0-9]/.test(newPass),
        special: /[^A-Za-z0-9\s]/.test(newPass),
        match: confirmPass.length > 0 && newPass === confirmPass
    };
    if (rcValLength) rcValLength.classList.toggle('valid', checks.length);
    if (rcValUpper) rcValUpper.classList.toggle('valid', checks.upper);
    if (rcValLower) rcValLower.classList.toggle('valid', checks.lower);
    if (rcValNumber) rcValNumber.classList.toggle('valid', checks.number);
    if (rcValSpecial) rcValSpecial.classList.toggle('valid', checks.special);
    if (rcValMatch) rcValMatch.classList.toggle('valid', checks.match);

    const codeIsValid = recoverResetCode && /^\d{6}$/.test(recoverResetCode.value.trim());
    if (saveRCBtn) saveRCBtn.disabled = !(codeIsValid && Object.values(checks).every(Boolean));
}

if (recoverNewPassword) recoverNewPassword.addEventListener('input', validateRCInputs);
if (recoverConfirmPassword) recoverConfirmPassword.addEventListener('input', validateRCInputs);
if (recoverResetCode) {
    recoverResetCode.addEventListener('input', () => {
        recoverResetCode.value = recoverResetCode.value.replace(/\D/g, '').slice(0, 6);
        validateRCInputs();
    });
}

if (resendRCBtn) {
    resendRCBtn.addEventListener('click', async () => {
        const email = passwordRecoveryEmail || (recoverReqEmail ? recoverReqEmail.value.trim().toLowerCase() : '');
        if (!email) {
            showNotification('Primero ingresa tu correo para reenviar el código', false);
            switchView('recoverRequestView');
            return;
        }

        setLoader(true);
        resendRCBtn.disabled = true;
        try {
            const response = await fetch(`${API_URL}/recover-password/request`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });
            if (!response.ok) throw new Error('No se pudo reenviar el código');
            showNotification('Código reenviado. Revisa tu correo.', true);
        } catch (error) {
            showNotification('No se pudo reenviar el código', false);
        } finally {
            resendRCBtn.disabled = false;
            setLoader(false);
        }
    });
}

// Step 2: reset password with code
if (recoverResetForm) {
    recoverResetForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const code = recoverResetCode.value.trim();
        const newPassword = recoverNewPassword.value;
        const confirmPassword = recoverConfirmPassword.value;

        if (!code || code.length !== 6 || !/^\d{6}$/.test(code)) {
            showNotification('El código debe ser exactamente 6 dígitos numéricos', false);
            return;
        }
        if (newPassword.length < 8 || !/[A-Z]/.test(newPassword) || !/[a-z]/.test(newPassword) ||
            !/[0-9]/.test(newPassword) || !/[^A-Za-z0-9]/.test(newPassword)) {
            showNotification('La contraseña no cumple los requisitos de seguridad', false);
            return;
        }
        if (newPassword !== confirmPassword) {
            showNotification('Las contraseñas no coinciden', false);
            return;
        }

        setLoader(true);
        try {
            const response = await fetch(`${API_URL}/recover-password/reset`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    reset_code: code,
                    new_password: newPassword,
                    confirm_password: confirmPassword
                })
            });
            const data = await response.json();
            if (response.ok) {
                showNotification('Contraseña restablecida correctamente. Ya puedes iniciar sesión.', true);
                recoverResetForm.reset();
                validateRCInputs();
                setTimeout(() => switchView('loginView'), 2500);
            } else {
                showNotification(data.message || data.detail || 'Código inválido o expirado', false);
            }
        } catch (error) {
            showNotification('Error de conexión con el servidor', false);
        } finally {
            setLoader(false);
        }
    });
}

// ============================================================
// Profile Update Logic (RF_04)
// ============================================================
toEditProfileBtn.addEventListener('click', () => {
    if (!currentUser) return;
    editNameInput.value = currentUser.name;
    editEmailInput.value = currentUser.email;
    validateInputs();
    switchView('editProfileView');
});

function validateInputs() {
    const nameVal = editNameInput.value.trim();
    const emailVal = editEmailInput.value.trim();
    if (nameVal.length >= 2 && nameVal.length <= 100) {
        valName.classList.add('valid');
    } else {
        valName.classList.remove('valid');
    }
    if (emailVal.includes('@')) {
        valEmail.classList.add('valid');
    } else {
        valEmail.classList.remove('valid');
    }
}

editNameInput.addEventListener('input', validateInputs);
editEmailInput.addEventListener('input', validateInputs);

editProfileForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('reservent_token');
    if (!token) { logout(); return; }

    const name = editNameInput.value.trim();
    const email = editEmailInput.value.trim();

    if (name.length < 2 || name.length > 100) {
        showNotification('El nombre debe tener entre 2 y 100 caracteres', false);
        return;
    }
    if (!email.includes('@')) {
        showNotification('El formato del correo no es válido', false);
        return;
    }

    setLoader(true);
    try {
        const response = await fetch(`${API_URL}/me`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ name, email })
        });

        let data = {};
        const ct = response.headers.get('content-type');
        if (ct && ct.includes('application/json')) {
            data = await response.json();
        } else {
            data = { detail: await response.text() };
        }

        if (response.ok) {
            currentUser = data;
            successNewName.textContent = data.name;
            successNewEmail.textContent = data.email;
            const now = new Date();
            const fDate = now.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }).replace(/\./g, '');
            const fTime = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', hour12: false });
            successUpdateTime.textContent = `${fDate}, ${fTime}`;
            showNotification('Información actualizada correctamente', true);
            switchView('profileSuccessView');
        } else {
            if (response.status === 409) {
                conflictNameInput.value = name;
                conflictEmailInput.value = email;
                switchView('profileConflictView');
            } else if (data.detail && Array.isArray(data.detail)) {
                showNotification(data.detail[0].msg, false);
            } else {
                showNotification(data.detail || 'Error al actualizar el perfil', false);
            }
        }
    } catch (error) {
        showNotification('Error de conexión con el servidor', false);
    } finally {
        setLoader(false);
    }
});

// ============================================================
// Change Password (RF_04 extension)
// ============================================================
backToProfileFromCP.addEventListener('click', (e) => {
    e.preventDefault();
    changePasswordForm.reset();
    resetCPChecklist();
    switchView('dashboardView');
});

cancelCPBtn.addEventListener('click', () => {
    changePasswordForm.reset();
    resetCPChecklist();
    switchView('dashboardView');
});

function resetCPChecklist() {
    [cpValLength, cpValUpper, cpValLower, cpValNumber, cpValMatch].forEach(li => {
        if (li) li.classList.remove('valid');
    });
}

function validateCPInputs() {
    const newPass = cpNewInput.value;
    const confirmPass = cpConfirmInput.value;
    if (cpValLength) cpValLength.classList.toggle('valid', newPass.length >= 8);
    if (cpValUpper) cpValUpper.classList.toggle('valid', /[A-Z]/.test(newPass));
    if (cpValLower) cpValLower.classList.toggle('valid', /[a-z]/.test(newPass));
    if (cpValNumber) cpValNumber.classList.toggle('valid', /[0-9]/.test(newPass));
    if (cpValMatch) cpValMatch.classList.toggle('valid', confirmPass.length > 0 && newPass === confirmPass);
}

cpNewInput.addEventListener('input', validateCPInputs);
cpConfirmInput.addEventListener('input', validateCPInputs);

changePasswordForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('reservent_token');
    if (!token) { logout(); return; }

    const currentPassword = cpCurrentInput.value;
    const newPassword = cpNewInput.value;
    const confirmPassword = cpConfirmInput.value;

    if (!currentPassword) {
        showNotification('Por favor ingresa tu contraseña actual', false);
        return;
    }
    if (newPassword.length < 8 || !/[A-Z]/.test(newPassword) || !/[a-z]/.test(newPassword) || !/[0-9]/.test(newPassword)) {
        showNotification('La nueva contraseña no cumple los requisitos de seguridad', false);
        return;
    }
    if (newPassword !== confirmPassword) {
        showNotification('Las contraseñas no coinciden', false);
        return;
    }

    setLoader(true);
    try {
        const response = await fetch(`${API_URL}/password`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ current_password: currentPassword, new_password: newPassword, confirm_password: confirmPassword })
        });

        let data = {};
        const ct = response.headers.get('content-type');
        if (ct && ct.includes('application/json')) data = await response.json();
        else data = { detail: await response.text() };

        if (response.ok) {
            changePasswordForm.reset();
            resetCPChecklist();
            successNewName.textContent = currentUser ? currentUser.name : 'Usuario';
            successNewEmail.textContent = '•••••••• (contraseña actualizada)';
            const now = new Date();
            const fDate = now.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }).replace(/\./g, '');
            const fTime = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', hour12: false });
            successUpdateTime.textContent = `${fDate}, ${fTime}`;
            showNotification('Contraseña actualizada correctamente', true);
            switchView('profileSuccessView');
        } else {
            let msg = 'Error al cambiar la contraseña';
            if (response.status === 400) msg = data.detail || 'La contraseña actual es incorrecta';
            else if (data.detail && Array.isArray(data.detail)) msg = data.detail[0].msg;
            else if (data.detail) msg = data.detail;
            showNotification(msg, false);
        }
    } catch (error) {
        showNotification('Error de conexión con el servidor', false);
    } finally {
        setLoader(false);
    }
});

// ============================================================
// Events List (RF_07)
// ============================================================
async function loadEventsView() {
    const isUser = currentUser !== null;
    if (adminCreateEventBtn) {
        if (isUser) {
            adminCreateEventBtn.classList.remove('hidden');
            adminCreateEventBtn.style.display = 'inline-flex';
        } else {
            adminCreateEventBtn.classList.add('hidden');
            adminCreateEventBtn.style.display = 'none';
        }
    }
    switchView('eventsGridView');
    await fetchAndRenderEvents();
}

async function fetchAndRenderEvents() {
    const search = eventSearchInput ? eventSearchInput.value.trim() : '';
    const modality = eventModalityFilter ? eventModalityFilter.value : '';
    const type = eventTypeFilter ? eventTypeFilter.value : '';

    let url = `${BASE_API_URL}/events?`;
    if (currentUser) url += `exclude_creator=${currentUser.id}&`;
    if (search) url += `search=${encodeURIComponent(search)}&`;
    if (modality) url += `modality=${encodeURIComponent(modality)}&`;
    if (type) url += `event_type=${encodeURIComponent(type)}&`;

    if (eventsGridContainer) {
        eventsGridContainer.innerHTML = '<div class="spinner"></div><p>Cargando eventos...</p>';
    }

    try {
        const response = await fetch(url, { cache: 'no-store' });
        if (!response.ok) throw new Error('Error al cargar eventos');
        const events = await response.json();
        renderEventCards(events);
    } catch (error) {
        if (eventsGridContainer) {
            eventsGridContainer.innerHTML = `
                <div class="empty-events-msg">
                    <div class="empty-icon">📡</div>
                    <h3>No se pudo cargar los eventos</h3>
                    <p>Verifica que el servidor esté en ejecución</p>
                    <button class="btn-outline" onclick="fetchAndRenderEvents()" style="margin-top:1rem">Reintentar</button>
                </div>
            `;
        }
    }
}


function renderEventCards(events) {
    if (!eventsGridContainer) return;
    if (!events || events.length === 0) {
        requestAnimationFrame(() => {
            eventsGridContainer.innerHTML = `
                <div class="empty-events-msg">
                    <div class="empty-icon">
                        <svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="var(--primary)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="opacity: 0.7; filter: drop-shadow(0 0 8px rgba(139, 92, 246, 0.4)); margin-bottom: 1rem;">
                            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                            <line x1="8" y1="21" x2="16" y2="21"></line>
                            <line x1="12" y1="17" x2="12" y2="21"></line>
                            <path d="M12 7v5l3 2"></path>
                        </svg>
                    </div>
                    <h3>No hay eventos disponibles</h3>
                    <p>Pronto habrá nuevos eventos y servicios exclusivos.</p>
                </div>
            `;
        });
        return;
    }

    const isAdmin = currentUser && currentUser.role.toLowerCase() === 'admin';

    // Build markup first, then update DOM in animation frame for maximum fluidity
    const markup = events.map((ev, index) => {
        const statusInfo = getEventStatusInfo(ev);
        const startDate = new Date(ev.start_datetime);
        const dateStr = startDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
        const timeStr = startDate.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', hour12: false });
        const modalityLabel = { presencial: 'Presencial', virtual: 'Virtual', hibrido: 'Híbrido' }[ev.modality] || capitalize(ev.modality);
        const typeLabel = { event: 'Evento', service: 'Servicio' }[ev.event_type] || capitalize(ev.event_type);
        const modalityIconSvg = ev.modality === 'virtual' 
            ? `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather-monitor"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>` 
            : ev.modality === 'hibrido' 
            ? `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather-shuffle"><polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line><polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="20" y2="20"></line><line x1="4" y1="4" x2="9" y2="9"></line></svg>` 
            : `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather-map-pin"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`;
        const canReserve = ev.status === 'available' && ev.available_capacity > 0;

        const parsed = parseDescription(ev.description || '');
        const descriptionText = parsed.description;
        const bannerUrl = parsed.banner;
        const price = parsed.price;

        const subtitleText = (price !== null && !isNaN(price) && price > 0) ? '✦ VIP ACCESS' : '✦ Exclusive Event';
        const formatPrice = (price) => {
            if (price === null || isNaN(price) || price <= 0) return 'Gratis';
            if (price >= 1000) {
                return `$${Math.round(price).toLocaleString('es-CO')} COP`;
            }
            return `$${Math.round(price).toLocaleString("es-CO")} COP`;
        };
        const availabilityText = ev.available_capacity > 0 
            ? `● ${ev.available_capacity} tickets available`
            : `● Sold out`;

        return `
        <div class="event-card stagger-item" data-event-id="${ev.id}" data-end-datetime="${ev.end_datetime || ev.start_datetime}" style="animation-delay: ${index * 0.07}s">
            ${bannerUrl 
                ? `<div class="event-card-banner">
                     <img loading="lazy" decoding="async" src="${escapeHtml(bannerUrl)}" alt="${escapeHtml(ev.name)}">
                     <div class="event-card-banner-overlay"></div>
                   </div>` 
                : `<div class="event-card-banner default-banner">
                     <div class="event-card-banner-overlay"></div>
                     <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="var(--primary)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="opacity: 0.65; filter: drop-shadow(0 4px 12px rgba(139, 92, 246, 0.25));"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"></path><line x1="13" y1="5" x2="13" y2="19"></line></svg>
                   </div>`
            }
            <div class="event-card-header ${statusInfo.headerClass}">
                <div class="event-type-badge">${typeLabel}</div>
                <div class="event-status-badge ${statusInfo.badgeClass}">${statusInfo.label}</div>
            </div>
            <div class="event-card-body">
                <span class="event-experience-label">${typeLabel} Experience</span>
                <h3 class="event-card-title">${escapeHtml(ev.name)}</h3>
                <span class="event-card-subtitle">${subtitleText}</span>
                <p class="event-card-desc">${escapeHtml(descriptionText || '')}</p>
                <div class="event-meta-list">
                    <div class="event-meta-item">
                        <span class="meta-icon">
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather-calendar"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                        </span>
                        <span>${dateStr} · ${timeStr}</span>
                    </div>
                    <div class="event-meta-item">
                        <span class="meta-icon">${modalityIconSvg}</span>
                        <span>${modalityLabel} · ${escapeHtml(ev.location || '')}</span>
                    </div>
                </div>
                
                <div class="event-starting-price">
                    <span class="starting-label">${price !== null && !isNaN(price) && price > 0 ? 'Starting at' : 'Admission'}</span>
                    <span class="starting-amount">${formatPrice(price)}</span>
                </div>
                
                <div class="event-availability-status ${ev.available_capacity === 0 ? 'sold-out' : ''}">
                    <span class="status-indicator-dot"></span>
                    <span class="status-indicator-text">${availabilityText}</span>
                </div>
            </div>
            <div class="event-card-footer" style="flex-direction: column; align-items: stretch; gap: 0.5rem; display: flex; padding-top: 1rem; border-top: 1px solid rgba(255,255,255,0.06);">
                ${(() => {
                    const isOwner = currentUser && ev.created_by === currentUser.id;
                    const bannerWarning = isOwner 
                        ? `<div class="autocompra-warning" style="background: rgba(239, 68, 68, 0.12); border: 1px solid rgba(239, 68, 68, 0.25); color: #fca5a5; font-size: 0.8rem; padding: 0.65rem 0.85rem; border-radius: 8px; font-weight: 500; text-align: center; margin-bottom: 0.5rem; width: 100%; display: flex; align-items: center; justify-content: center; gap: 6px; line-height: 1.3;">
                             <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                             Este evento fue creado por ti. No puedes comprar entradas para tus propios eventos.
                           </div>`
                        : '';

                    let footerActions = '';
                    if (isOwner) {
                        footerActions = `
                            <div class="admin-actions-container">
                                <button class="btn-primary btn-admin" onclick="openEventAdminDashboard(${ev.id})" title="Administrar evento">
                                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:flex; flex-shrink:0;"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line></svg>
                                    <span>Administrar</span>
                                </button>
                                <button class="btn-outline btn-edit-event" onclick="openEventForm(${ev.id})" title="Editar evento">
                                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:flex; flex-shrink:0;"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg> 
                                    <span>Editar</span>
                                </button>
                                ${ev.status !== 'cancelled' && ev.status !== 'cancelado' ? `
                                <button class="btn-cancel-event" onclick="cancelEvent(${ev.id})" title="Cancelar evento">
                                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:flex; flex-shrink:0;"><circle cx="12" cy="12" r="10"></circle><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line></svg> 
                                    <span>Cancelar</span>
                                </button>` : ''}
                            </div>
                        `;
                    } else {
                        footerActions = canReserve 
                            ? `<button class="btn-primary btn-reserve" onclick="openCheckout(${ev.id})" style="width: 100%; justify-content: center; height: 42px;">Reservar</button>` 
                            : `<button class="btn-outline btn-disabled-action" disabled style="width: 100%; justify-content: center; height: 42px;">${statusInfo.cta}</button>`;
                    }

                    return bannerWarning + footerActions;
                })()}
            </div>
        </div>
        `;
    }).join('');

    requestAnimationFrame(() => {
        if (eventsGridContainer) {
            eventsGridContainer.innerHTML = markup;
        }
    });
}

function getEventStatusInfo(ev) {
    switch (ev.status) {
        case 'available':
            return { label: 'Disponible', badgeClass: 'badge-available', headerClass: 'header-available', cta: 'Disponible' };
        case 'sold_out':
            return { label: 'Agotado', badgeClass: 'badge-soldout', headerClass: 'header-soldout', cta: 'Agotado' };
        case 'finished':
        case 'finalizado':
            return { label: 'Finalizado', badgeClass: 'badge-finished', headerClass: 'header-finished', cta: 'Finalizado' };
        case 'cancelled':
        case 'cancelado':
            return { label: 'Cancelado', badgeClass: 'badge-finished', headerClass: 'header-finished', cta: 'Cancelado' };
        default:
            return { label: capitalize(ev.status), badgeClass: 'badge-available', headerClass: 'header-available', cta: capitalize(ev.status) };
    }
}

// Event filter/search with debounce
if (eventSearchInput) {
    eventSearchInput.addEventListener('input', () => {
        clearTimeout(eventsSearchDebounce);
        eventsSearchDebounce = setTimeout(fetchAndRenderEvents, 400);
    });
}
if (eventModalityFilter) eventModalityFilter.addEventListener('change', fetchAndRenderEvents);
if (eventTypeFilter) eventTypeFilter.addEventListener('change', fetchAndRenderEvents);

// Serialization helpers to pack Banner and Price inside the description column
function serializeDescription(descText, bannerUrl, price) {
    return `${(descText || '').trim()}|||${(bannerUrl || '').trim()}|||${price !== '' ? parseFloat(price) : ''}`;
}

function parseDescription(serialized) {
    if (!serialized) return { description: '', banner: '', price: null };
    const parts = serialized.split('|||');
    if (parts.length < 2) return { description: serialized, banner: '', price: null };
    return {
        description: parts[0] || '',
        banner: parts[1] || '',
        price: parts[2] ? parseFloat(parts[2]) : null
    };
}

// ============================================================
// Admin: Create/Edit Event (RF_05, RF_06)
// ============================================================
async function openEventForm(eventId, fromView) {
    if (fromView) {
        eventFormBackView = fromView;
    } else {
        eventFormBackView = localStorage.getItem('reservent_active_view') || 'eventsGridView';
    }

    if (eventForm) eventForm.reset();
    if (eventFormBannerFile) eventFormBannerFile.value = '';
    updateBannerPreview('');
    if (eventFormId) eventFormId.value = '';
    if (eventFormStatusGroup) eventFormStatusGroup.style.display = 'none';

    if (eventId) {
        localStorage.setItem('reservent_form_event_id', eventId);
        // Edit mode
        if (eventFormTitle) eventFormTitle.textContent = 'Editar Evento';
        if (eventFormDesc) eventFormDesc.textContent = 'Modifica la información del evento. No puedes editar si ya ha iniciado.';
        setLoader(true);
        try {
            const response = await fetch(`${BASE_API_URL}/events/${eventId}`);
            if (!response.ok) throw new Error('Evento no encontrado');
            const ev = await response.json();

            if (eventFormId) eventFormId.value = ev.id;
            if (eventFormName) eventFormName.value = ev.name;
            
            const parsed = parseDescription(ev.description || '');
            if (eventFormDescription) eventFormDescription.value = parsed.description;
            if (eventFormBanner) {
                eventFormBanner.value = parsed.banner;
                updateBannerPreview(parsed.banner);
            }
            if (eventFormPrice) eventFormPrice.value = parsed.price !== null ? parsed.price : '';

            if (eventFormType) eventFormType.value = ev.event_type;
            if (eventFormModality) eventFormModality.value = ev.modality;
            if (eventFormLocation) eventFormLocation.value = ev.location || '';
            if (eventFormCapacity) eventFormCapacity.value = ev.total_capacity;

            // Format datetime for input
            if (eventFormStart && ev.start_datetime) {
                eventFormStart.value = formatDatetimeLocal(ev.start_datetime);
            }
            if (eventFormEnd && ev.end_datetime) {
                eventFormEnd.value = formatDatetimeLocal(ev.end_datetime);
            }
            if (eventFormStatus) eventFormStatus.value = ev.status;
            if (eventFormStatusGroup) eventFormStatusGroup.style.display = 'block';
        } catch (err) {
            showNotification('Error al cargar el evento', false);
            return;
        } finally {
            setLoader(false);
        }
    } else {
        localStorage.removeItem('reservent_form_event_id');
        // Create mode
        if (eventFormTitle) eventFormTitle.textContent = 'Crear Nuevo Evento';
        if (eventFormDesc) eventFormDesc.textContent = 'Completa la información técnica del evento o servicio a registrar en la plataforma.';
        if (eventFormBanner) {
            eventFormBanner.value = '';
            updateBannerPreview('');
        }
        if (eventFormPrice) eventFormPrice.value = '';
    }

    clearFormValidationEffects();
    checkFormValidity(false);
    switchView('adminEventFormView');
}

function formatDatetimeLocal(isoString) {
    const d = new Date(isoString);
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

if (eventForm) {
    eventForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Comprehensive check validation
        const isValid = checkFormValidity(true);
        if (!isValid) {
            showNotification('Por favor corrige los errores del formulario', false);
            return;
        }

        const token = localStorage.getItem('reservent_token');
        if (!token) { logout(); return; }

        const id = eventFormId ? eventFormId.value : '';
        const isEdit = !!id;

        const payload = {
            name: eventFormName.value.trim(),
            description: serializeDescription(
                eventFormDescription.value.trim(),
                eventFormBanner.value.trim(),
                eventFormPrice.value.trim()
            ),
            event_type: eventFormType.value,
            modality: eventFormModality.value,
            location: eventFormLocation.value.trim(),
            start_datetime: eventFormStart.value,
            end_datetime: eventFormEnd.value,
            total_capacity: parseInt(eventFormCapacity.value, 10),
            status: isEdit && eventFormStatus ? eventFormStatus.value : 'available'
        };

        setLoader(true);
        try {
            const url = isEdit ? `${BASE_API_URL}/events/${id}` : `${BASE_API_URL}/events`;
            const method = isEdit ? 'PUT' : 'POST';
            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(payload)
            });

            const data = await response.json();
            if (response.ok) {
                showNotification(isEdit ? 'Evento actualizado correctamente' : 'Evento creado correctamente', true);
                updateCreatorNavVisibility(currentUser);
                setTimeout(() => goBackFromEventForm(), 1500);
            } else {
                if (data.detail && Array.isArray(data.detail)) {
                    showNotification(data.detail[0].msg, false);
                } else {
                    showNotification(data.detail || 'Error al guardar el evento', false);
                }
            }
        } catch (error) {
            showNotification('Error de conexión con el servidor', false);
        } finally {
            setLoader(false);
        }
    });
}

// ============================================================
// Checkout: Reserve + Pay (RF_09, RF_10, RF_12)
// ============================================================
async function openCheckout(eventId) {
    const token = localStorage.getItem('reservent_token');
    if (!currentUser || !token) {
        showNotification('Debes iniciar sesión para realizar una reservación', false);
        switchView('loginView');
        return;
    }
    localStorage.setItem('reservent_checkout_event_id', eventId);

    setLoader(true);
    try {
        const response = await fetch(`${BASE_API_URL}/events/${eventId}`);
        if (!response.ok) throw new Error('Evento no encontrado');
        const ev = await response.json();

        // Expiration check in frontend
        const isOwner = currentUser && ev.created_by === currentUser.id;
        const isAdmin = currentUser && currentUser.role.toLowerCase() === 'admin';
        const now = new Date();
        const endDt = ev.end_datetime ? new Date(ev.end_datetime) : new Date(ev.start_datetime);
        const isExpired = now > endDt || ev.status === 'finished' || ev.status === 'finalizado' || ev.status === 'cancelled' || ev.status === 'cancelado';
        
        if (isExpired && !isOwner && !isAdmin) {
            showNotification('Este evento ha finalizado o ha sido cancelado y no admite nuevas reservas.', false);
            setLoader(false);
            switchView('eventsGridView');
            return;
        }

        currentCheckoutEvent = ev;
        currentCheckoutReservationId = null;
        currentCheckoutQty = 1;

        // Populate checkout view
        if (checkoutEventName) checkoutEventName.textContent = ev.name;
        if (checkoutEventDetails) {
            const startDate = new Date(ev.start_datetime);
            const dateStr = startDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
            const timeStr = startDate.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', hour12: false });
            checkoutEventDetails.textContent = `${dateStr} · ${timeStr} · ${ev.location || ''}`;
        }
        if (checkoutAvailableSeats) checkoutAvailableSeats.textContent = `${ev.available_capacity} disponibles`;

        // Populate dynamic premium checkout elements
        const parsed = parseDescription(ev.description || '');
        const isFree = parsed.price === null || isNaN(parsed.price) || parsed.price <= 0;

        const checkoutEventImage = document.getElementById('checkoutEventImage');
        if (checkoutEventImage) {
            if (parsed.banner) {
                checkoutEventImage.src = parsed.banner;
            } else {
                checkoutEventImage.src = 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=1000';
            }
        }

        const checkoutTicketPriceElements = document.querySelectorAll('#checkoutTicketPrice');
        checkoutTicketPriceElements.forEach(el => {
            el.textContent = isFree ? 'Gratis' : `$${Math.round(parsed.price).toLocaleString("es-CO")} COP`;
        });

        updateCheckoutQuantityUI();

        // Pre-fill holder name
        if (paymentHolderName && currentUser) paymentHolderName.value = currentUser.name;

        // Reset payment form
        if (paymentForm) paymentForm.reset();
        if (paymentHolderName && currentUser) paymentHolderName.value = currentUser.name;

        // Reset card display text fields to default placeholders
        if (cardDisplayNumber) cardDisplayNumber.textContent = '•••• •••• •••• ••••';
        if (cardDisplayHolder) cardDisplayHolder.textContent = currentUser ? currentUser.name.toUpperCase() : 'JUAN PEREZ';
        if (cardDisplayExpiry) cardDisplayExpiry.textContent = 'MM/AA';
        if (cardDisplayCvv) cardDisplayCvv.textContent = '•••';

        const checkoutPaymentTitle = document.getElementById('checkoutPaymentTitle');
        const paymentCardContainer = document.querySelector('.payment-card-container');
        const cardNumberGroup = document.getElementById('cardNumberGroup');
        const cardExpiryCvvGroup = document.getElementById('cardExpiryCvvGroup');
        const paymentSubmitBtn = document.getElementById('paymentSubmitBtn');
        const paymentHolderLabel = document.getElementById('paymentHolderLabel');

        if (isFree) {
            // Hide payment card visual and credential inputs
            if (paymentCardContainer) paymentCardContainer.style.display = 'none';
            if (cardNumberGroup) cardNumberGroup.style.display = 'none';
            if (cardExpiryCvvGroup) cardExpiryCvvGroup.style.display = 'none';
            
            // Set fields as not required so HTML5 native validations do not block form submit
            if (paymentCardNumber) paymentCardNumber.required = false;
            if (paymentExpiry) paymentExpiry.required = false;
            if (paymentCvv) paymentCvv.required = false;

            if (checkoutPaymentTitle) checkoutPaymentTitle.textContent = 'Confirmación de Inscripción';
            if (paymentHolderLabel) paymentHolderLabel.textContent = 'Nombre para el Ticket';
            if (paymentSubmitBtn) paymentSubmitBtn.textContent = 'Obtener Entrada Gratis';
        } else {
            // Show payment card visual and credential inputs
            if (paymentCardContainer) paymentCardContainer.style.display = 'block';
            if (cardNumberGroup) cardNumberGroup.style.display = 'block';
            if (cardExpiryCvvGroup) cardExpiryCvvGroup.style.display = 'grid';
            
            // Set fields as required for paid events
            if (paymentCardNumber) paymentCardNumber.required = true;
            if (paymentExpiry) paymentExpiry.required = true;
            if (paymentCvv) paymentCvv.required = true;

            if (checkoutPaymentTitle) checkoutPaymentTitle.textContent = 'Pago Simulado Seguro';
            if (paymentHolderLabel) paymentHolderLabel.textContent = 'Nombre del Titular';
            if (paymentSubmitBtn) paymentSubmitBtn.textContent = 'Procesar Pago Simulado';
        }

        switchView('checkoutView');
    } catch (error) {
        showNotification('Error al cargar los datos del evento', false);
    } finally {
        setLoader(false);
    }
}

function updateCheckoutQuantityUI() {
    if (checkoutQuantity) checkoutQuantity.textContent = currentCheckoutQty;
    
    let totalText = `${currentCheckoutQty} Entrada${currentCheckoutQty !== 1 ? 's' : ''}`;
    if (currentCheckoutEvent) {
        const parsed = parseDescription(currentCheckoutEvent.description || '');
        const isFree = parsed.price === null || isNaN(parsed.price) || parsed.price <= 0;
        
        const checkoutSubtotal = document.getElementById('checkoutSubtotal');
        const checkoutTotalVal = document.getElementById('checkoutTotalVal');
        
        if (isFree) {
            totalText += ` (Total: Gratis)`;
            if (checkoutSubtotal) checkoutSubtotal.textContent = 'Gratis';
            if (checkoutTotalVal) checkoutTotalVal.textContent = 'Gratis';
        } else {
            const subtotalVal = parsed.price * currentCheckoutQty;
            totalText += ` (Total: $${Math.round(subtotalVal).toLocaleString("es-CO")} COP)`;
            if (checkoutSubtotal) checkoutSubtotal.textContent = `$${Math.round(subtotalVal).toLocaleString("es-CO")} COP`;
            if (checkoutTotalVal) checkoutTotalVal.textContent = `$${Math.round(subtotalVal).toLocaleString("es-CO")} COP`;
        }
    }
    if (checkoutTotalText) checkoutTotalText.textContent = totalText;

    const maxQty = currentCheckoutEvent ? currentCheckoutEvent.available_capacity : 10;
    if (btnDecQty) btnDecQty.disabled = currentCheckoutQty <= 1;
    if (btnIncQty) btnIncQty.disabled = currentCheckoutQty >= maxQty;
}

if (btnDecQty) {
    btnDecQty.addEventListener('click', () => {
        if (currentCheckoutQty > 1) {
            currentCheckoutQty--;
            updateCheckoutQuantityUI();
        }
    });
}
if (btnIncQty) {
    btnIncQty.addEventListener('click', () => {
        const maxQty = currentCheckoutEvent ? currentCheckoutEvent.available_capacity : 10;
        if (currentCheckoutQty < maxQty) {
            currentCheckoutQty++;
            updateCheckoutQuantityUI();
        }
    });
}

if (paymentForm) {
    paymentForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('reservent_token');
        if (!token) { logout(); return; }
        if (!currentCheckoutEvent) {
            showNotification('No hay evento seleccionado', false);
            return;
        }

        const holderName = paymentHolderName ? paymentHolderName.value.trim() : '';
        const cardNumber = paymentCardNumber ? paymentCardNumber.value.trim() : '';

        const parsed = parseDescription(currentCheckoutEvent.description || '');
        const isFree = parsed.price === null || isNaN(parsed.price) || parsed.price <= 0;

        if (!holderName) {
            showNotification(isFree ? 'El nombre para el ticket es obligatorio' : 'El nombre del titular es obligatorio', false);
            return;
        }

        let cleanCardNumber = '';
        if (!isFree) {
            cleanCardNumber = cardNumber.replace(/\s+/g, '');
            if (!cleanCardNumber || !/^\d{16}$/.test(cleanCardNumber)) {
                showNotification('El número de tarjeta debe tener exactamente 16 dígitos', false);
                return;
            }
        } else {
            // Bypass card verification for free events using valid simulated card format
            cleanCardNumber = '0000000000000000';
        }

        // Dynamically adjust step messages for free events
        const payStep2Text = payStep2 ? payStep2.querySelector('span:last-child') : null;
        const payStep3Text = payStep3 ? payStep3.querySelector('span:last-child') : null;
        if (isFree) {
            if (payStep2Text) payStep2Text.textContent = 'Confirmando acceso libre...';
            if (payStep3Text) payStep3Text.textContent = 'Procesando registro...';
        } else {
            if (payStep2Text) payStep2Text.textContent = 'Verificando pasarela de pago...';
            if (payStep3Text) payStep3Text.textContent = 'Procesando pago seguro...';
        }

        const delay = ms => new Promise(res => setTimeout(res, ms));

        // Show the checkout loading overlay and reset all step items
        if (checkoutLoadingOverlay) {
            checkoutLoadingOverlay.classList.add('active');
        }
        
        const steps = [payStep1, payStep2, payStep3, payStep4];
        steps.forEach(step => {
            if (step) {
                step.classList.remove('active', 'completed');
            }
        });

        try {
            // STEP 1: Creando reserva oficial
            if (payStep1) payStep1.classList.add('active');

            const resResponse = await fetch(`${BASE_API_URL}/reservations`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    event_id: currentCheckoutEvent.id,
                    quantity: currentCheckoutQty
                })
            });

            if (!resResponse.ok) {
                const resData = await resResponse.json();
                if (checkoutLoadingOverlay) checkoutLoadingOverlay.classList.remove('active');
                showNotification(resData.detail || 'Error al crear la reserva', false);
                return;
            }

            const reservation = await resResponse.json();
            currentCheckoutReservationId = reservation.id;

            if (payStep1) {
                payStep1.classList.remove('active');
                payStep1.classList.add('completed');
            }

            // STEP 2: Verificando pasarela de pago
            if (payStep2) payStep2.classList.add('active');
            if (payStep2) {
                payStep2.classList.remove('active');
                payStep2.classList.add('completed');
            }

            // STEP 3: Procesando pago seguro
            if (payStep3) payStep3.classList.add('active');

            const payResponse = await fetch(`${BASE_API_URL}/reservations/${reservation.id}/pay`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    holder_name: holderName,
                    card_number: cleanCardNumber
                })
            });

            const payData = await payResponse.json();

            if (!payResponse.ok) {
                const msg = payData.detail || 'Error al procesar el pago';
                if (checkoutLoadingOverlay) checkoutLoadingOverlay.classList.remove('active');
                showNotification(msg, false);
                return;
            }

            if (payStep3) {
                payStep3.classList.remove('active');
                payStep3.classList.add('completed');
            }

            // STEP 4: Generando ticket digital VIP
            if (payStep4) payStep4.classList.add('active');

            if (payStep4) {
                payStep4.classList.remove('active');
                payStep4.classList.add('completed');
            }

            // No aesthetic delay needed before finishing

            // Hide the overlay and process results
            if (checkoutLoadingOverlay) checkoutLoadingOverlay.classList.remove('active');

            const { payment, ticket, message } = payData;
            if (payment.result === 'approved' && ticket) {
                showNotification(`${message} — Ticket: ${ticket.ticket_code}`, true);
                setTimeout(() => loadMyTickets(), 600); // Faster redirect
            } else {
                showNotification(message, false);
                setTimeout(() => loadEventsView(), 1000); // Faster redirect
            }

        } catch (error) {
            if (checkoutLoadingOverlay) checkoutLoadingOverlay.classList.remove('active');
            showNotification('Error de conexión con el servidor', false);
        }
    });
}

// ============================================================
// My Tickets (RF_16)
// ============================================================
async function loadMyTickets() {
    switchView('myTicketsView');
    const token = localStorage.getItem('reservent_token');
    if (!token) { logout(); return; }

    if (myTicketsGrid) {
        myTicketsGrid.innerHTML = '<div class="spinner"></div><p>Cargando tickets...</p>';
    }
    if (noTicketsMessage) noTicketsMessage.classList.add('hidden');

    try {
        const response = await fetch(`${BASE_API_URL}/tickets/my`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Error al cargar tickets');
        const tickets = await response.json();
        allMyTickets = tickets;
        applyTicketFiltersAndRender();
    } catch (error) {
        if (myTicketsGrid) {
            myTicketsGrid.innerHTML = `<div class="empty-events-msg">
                <div class="empty-icon">
                    <svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="var(--warning)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="opacity: 0.7; filter: drop-shadow(0 0 8px rgba(245, 158, 11, 0.4)); margin-bottom: 1rem;">
                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                        <line x1="12" y1="9" x2="12" y2="13"></line>
                        <line x1="12" y1="17" x2="12.01" y2="17"></line>
                    </svg>
                </div>
                <h3>Error al cargar tickets</h3>
                <p>Verifica tu conexión e intenta de nuevo.</p>
            </div>`;
        }
    }
}

function formatTicketCodes(ticketCode) {
    let fullCode = (ticketCode || '').trim();
    if (!fullCode.toUpperCase().startsWith('RSV-')) {
        fullCode = 'RSV-' + fullCode;
    }
    fullCode = fullCode.toUpperCase();
    
    let shortSerial = 'RSV-';
    const parts = fullCode.split('-');
    if (parts.length > 1 && parts[0] === 'RSV') {
        shortSerial += parts[1];
    } else if (parts.length > 0) {
        shortSerial += parts[0];
    } else {
        shortSerial += fullCode.replace('RSV-', '').substring(0, 8);
    }
    
    return { fullCode, shortSerial };
}

function getEventCategoryIcon(name, desc, modality) {
    const n = (name || '').toLowerCase();
    const d = (desc || '').toLowerCase();
    
    if (modality === 'virtual') {
        return `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="banner-icon"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>`;
    }
    
    // Music / Concerts
    if (n.includes('concierto') || n.includes('música') || n.includes('music') || n.includes('recital') || n.includes('festival') || n.includes('banda') || n.includes('rock') || n.includes('pop') || n.includes('orquesta') || n.includes('canto') || n.includes('dj') ||
        d.includes('concierto') || d.includes('música') || d.includes('music') || d.includes('banda')) {
        return `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="banner-icon"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>`;
    }
    
    // Conferences / Talks
    if (n.includes('conferencia') || n.includes('charla') || n.includes('seminario') || n.includes('congreso') || n.includes('taller') || n.includes('ponente') || n.includes('foro') || n.includes('clase') || n.includes('webinar') || n.includes('educa') ||
        d.includes('conferencia') || d.includes('charla') || d.includes('seminario') || d.includes('congreso') || d.includes('taller')) {
        return `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="banner-icon"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>`;
    }
    
    // Theater / Performing Arts
    if (n.includes('teatro') || n.includes('obra') || n.includes('drama') || n.includes('comedia') || n.includes('máscara') || n.includes('actuación') || n.includes('danza') || n.includes('baile') || n.includes('show') ||
        d.includes('teatro') || d.includes('obra') || d.includes('danza') || d.includes('baile')) {
        return `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="banner-icon"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>`;
    }
    
    // Sports
    if (n.includes('deporte') || n.includes('partido') || n.includes('fútbol') || n.includes('futbol') || n.includes('torneo') || n.includes('trofeo') || n.includes('carrera') || n.includes('campeonato') || n.includes('fitness') || n.includes('gym') ||
        d.includes('deporte') || d.includes('partido') || d.includes('fútbol') || d.includes('torneo')) {
        return `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="banner-icon"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34"></path><path d="M12 2a6 6 0 0 1 6 6v5a6 6 0 0 1-6 6 6 6 0 0 1-6-6V8a6 6 0 0 1 6-6z"></path></svg>`;
    }
    
    // Default (Premium ticket)
    return `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="banner-icon"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"></path><line x1="13" y1="5" x2="13" y2="19"></line></svg>`;
}

function renderMyTickets(tickets) {
    if (!myTicketsGrid) return;

    if (!tickets || tickets.length === 0) {
        requestAnimationFrame(() => {
            myTicketsGrid.innerHTML = '';
            if (noTicketsMessage) noTicketsMessage.classList.remove('hidden');
        });
        return;
    }

    if (noTicketsMessage) noTicketsMessage.classList.add('hidden');

    const markup = tickets.map((ticket, index) => {
        const dateStr = formatTicketDateTime(ticket.generated_at);
        const badgeInfo = getTicketStatusBadgeInfo(ticket);
        const statusClass = badgeInfo.statusClass;
        const statusLabel = badgeInfo.statusLabel;

        const usedText = ticket.used_at ? formatTicketDateTime(ticket.used_at) : '';

        const evName = ticket.event ? ticket.event.name : 'Entrada Reservent';
        const evLocation = ticket.event ? ticket.event.location : 'Ubicación del evento';
        let evDateStr = 'Fecha reservada';
        if (ticket.event && ticket.event.start_datetime) {
            evDateStr = formatTicketDateTime(ticket.event.start_datetime);
        }

        // Format code and serial based on prompt specs
        const { fullCode, shortSerial } = formatTicketCodes(ticket.ticket_code);

        // Fallback QR code generator if database has a null/empty url
        const qrPayload = {
            ticketId: ticket.id,
            eventId: ticket.event ? ticket.event.id : 0,
            userId: ticket.user_id,
            validationCode: fullCode,
            status: ticket.status,
            timestamp: ticket.generated_at
        };
        const qrCodeUrl = ticket.qr_code_url || `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(JSON.stringify(qrPayload))}`;

        // Parse description to extract event banner
        const parsed = ticket.event ? parseDescription(ticket.event.description || '') : { description: '', banner: '', price: null };
        const bannerUrl = parsed.banner;

        // Container div with dynamic ID for print targeting
        return `
        <div class="ticket-card-wrapper stagger-item" id="ticket-wrapper-${ticket.id}" data-ticket-id="${ticket.id}" data-ticket-status="${ticket.status}" style="animation-delay: ${index * 0.1}s" onclick="toggleTicketFlip(event, this)">
            <div class="ticket-card-inner">
                <!-- CARA FRONTAL -->
                <div class="ticket-card-face ticket-card-front ${ticket.status === 'used' ? 'ticket-used-overlay' : ''}">
                    <div class="ticket-glow"></div>
                    
                    <!-- PARTE SUPERIOR: Banner Image or Dynamic Generator -->
                    ${bannerUrl 
                        ? `<div class="ticket-banner-header has-image">
                             <img src="${escapeHtml(bannerUrl)}" alt="Banner del Evento" loading="lazy" decoding="async" style="width:100%; height:100%; object-fit:cover;">
                           </div>` 
                        : `<div class="ticket-banner-header default-banner">
                             <div class="banner-glow-circle"></div>
                             <div class="banner-waves-bg">
                                 <svg viewBox="0 0 100 100" preserveAspectRatio="none" style="width:100%; height:100%; opacity:0.18; pointer-events:none;">
                                     <path d="M0,50 Q25,20 50,50 T100,50" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="1"></path>
                                     <path d="M0,60 Q25,30 50,60 T100,60" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1"></path>
                                     <path d="M0,40 Q25,10 50,40 T100,40" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1"></path>
                                 </svg>
                             </div>
                             <div class="banner-icon-wrapper">
                                 <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="default-banner-ticket-icon">
                                     <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"></path>
                                     <polygon points="12 8 13.5 11 16.5 11.5 14.25 13.5 14.75 16.5 12 15 9.25 16.5 9.75 13.5 7.5 11.5 10.5 11" fill="rgba(255,255,255,0.15)"></polygon>
                                 </svg>
                             </div>
                           </div>`
                    }
                    
                    <div class="ticket-card-content">
                        <div class="ticket-header">
                            <span class="ticket-brand">Reservent<span class="ticket-dot">.</span></span>
                            <span class="ticket-status-badge ${statusClass}">${statusLabel}</span>
                        </div>
                        <div class="ticket-body">
                            <h3 class="ticket-title">${escapeHtml(evName.toUpperCase())}</h3>
                            <div class="ticket-info">
                                <div class="ticket-info-item">
                                    <div class="ticket-info-icon">
                                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                    </div>
                                    <div class="ticket-info-texts">
                                        <span class="ticket-info-label">LUGAR</span>
                                        <span class="ticket-info-value">${escapeHtml(evLocation)}</span>
                                    </div>
                                </div>
                                <div class="ticket-info-item">
                                    <div class="ticket-info-icon">
                                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                    </div>
                                    <div class="ticket-info-texts">
                                        <span class="ticket-info-label">FECHA / HORA</span>
                                        <span class="ticket-info-value">${escapeHtml(evDateStr)}</span>
                                    </div>
                                </div>
                                <div class="ticket-info-item">
                                    <div class="ticket-info-icon">
                                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path><line x1="4" y1="22" x2="4" y2="15"></line></svg>
                                    </div>
                                    <div class="ticket-info-texts">
                                        <span class="ticket-info-label">SERIAL</span>
                                        <span class="ticket-info-value serial-highlight">${escapeHtml(shortSerial)}</span>
                                    </div>
                                </div>
                                ${usedText ? `
                                <div class="ticket-info-item">
                                    <div class="ticket-info-icon" style="background:rgba(16,185,129,0.1); border-color:rgba(16,185,129,0.2); color:#10b981;">
                                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    </div>
                                    <div class="ticket-info-texts">
                                        <span class="ticket-info-label" style="color:#10b981;">ACCESO REGISTRADO</span>
                                        <span class="ticket-info-value" style="color:#10b981; font-weight: 700;">${escapeHtml(usedText)}</span>
                                    </div>
                                </div>
                                ` : ''}
                            </div>
                        </div>
                        <div class="ticket-footer-front">
                            <div class="ticket-flip-hint">
                                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg>
                                Toca para ver reverso (QR)
                            </div>
                        </div>
                    </div>
                </div>

                <!-- CARA TRASERA -->
                <div class="ticket-card-face ticket-card-back ${ticket.status === 'used' ? 'ticket-used-overlay' : ''}">
                    <div class="ticket-glow"></div>
                    <div class="ticket-card-content">
                        <div class="ticket-header">
                            <span class="ticket-brand">Reservent<span class="ticket-dot">.</span></span>
                            <span class="ticket-status-badge ${statusClass}">${statusLabel}</span>
                        </div>
                        
                        <div class="ticket-back-content">
                            <!-- QR Code Section -->
                            <div class="ticket-qr-section">
                                <div class="ticket-qr-container">
                                    <img src="${qrCodeUrl}" alt="Código QR de validación" style="image-rendering: pixelated;" loading="lazy" decoding="async">
                                </div>
                            </div>
                            
                            <!-- Barcode Section -->
                            <div class="ticket-barcode-section">
                                <div class="ticket-barcode-container">
                                    <svg class="ticket-barcode-svg" data-code="${escapeHtml(fullCode)}"></svg>
                                </div>
                            </div>
                            
                            <!-- Full UUID Display -->
                            <div class="ticket-uuid-display">
                                <span class="uuid-label">CÓDIGO DE VALIDACIÓN</span>
                                <span class="uuid-value">${escapeHtml(fullCode)}</span>
                            </div>
                        </div>
                        
                        <div class="ticket-footer-back">
                            <div style="display: flex; flex-direction: column; gap: 8px; width: 100%;">
                                <div class="ticket-info-item" style="justify-content: space-between; width: 100%;">
                                    <div style="display: flex; align-items: center; gap: 8px;">
                                        <div class="ticket-info-icon">
                                            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v4l3 3"></path></svg>
                                        </div>
                                        <div class="ticket-info-texts">
                                            <span class="ticket-info-label">COMPRADO</span>
                                            <span class="ticket-info-value" style="font-size: 0.78rem;">${dateStr}</span>
                                        </div>
                                    </div>
                                </div>
                                ${ticket.used_at ? `
                                <div class="ticket-info-item" style="justify-content: space-between; width: 100%;">
                                    <div style="display: flex; align-items: center; gap: 8px;">
                                        <div class="ticket-info-icon" style="background: rgba(16, 185, 129, 0.08); border-color: rgba(16, 185, 129, 0.2); color: #10b981;">
                                            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                        </div>
                                        <div class="ticket-info-texts">
                                            <span class="ticket-info-label" style="color: #10b981;">ACCESO REGISTRADO</span>
                                            <span class="ticket-info-value" style="font-size: 0.78rem; color: #10b981; font-weight: 700;">${usedText}</span>
                                        </div>
                                    </div>
                                </div>
                                ` : ''}
                            </div>
                        </div>
                            <div class="ticket-actions-group">
                                <button class="btn-ticket-action" onclick="copyTicketCodeBack(event, '${escapeHtml(fullCode)}')" title="Copiar código completo">
                                    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle; margin-right:4px;"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                                    Copiar
                                </button>
                                <button class="btn-ticket-action" onclick="event.stopPropagation(); window.open('${BASE_API_URL}/tickets/${ticket.ticket_code}/download', '_blank')" title="Descargar Ticket PDF Premium">
                                    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle; margin-right:4px;"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                                    Descargar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        `;
    }).join('');

    window.downloadTicketImageNatively = async function(e, ticketId) {
        if (e) e.stopPropagation();
        if (window.isTouchScrolling) return;

        const actualId = parseInt(ticketId.replace('ticket-wrapper-', ''), 10);
        const ticket = allMyTickets.find(t => t.id === actualId);
        if (!ticket) {
            showNotification("Error: Datos del ticket no encontrados.", false);
            return;
        }

        showNotification("Generando PDF del ticket en alta resolución...", false);

        // Helper to load image securely with Promise and CORS handling
        const loadImage = (src) => {
            return new Promise((resolve) => {
                if (!src) {
                    resolve(null);
                    return;
                }
                const img = new Image();
                img.crossOrigin = 'anonymous';
                img.onload = () => resolve(img);
                img.onerror = () => resolve(null);
                img.src = src;
            });
        };

        const getBarcodeDataUrl = (code) => {
            try {
                const canvas = document.createElement('canvas');
                if (typeof JsBarcode === 'function') {
                    JsBarcode(canvas, code, {
                        format: "CODE128",
                        lineColor: "#090d16",
                        width: 2,
                        height: 44,
                        displayValue: false,
                        background: "#ffffff",
                        margin: 0
                    });
                    return canvas.toDataURL("image/png");
                }
            } catch (e) {
                console.error("Error generating barcode canvas:", e);
            }
            return null;
        };

        const dateStr = formatTicketDateTime(ticket.generated_at);
        const badgeInfo = getTicketStatusBadgeInfo(ticket);
        const statusClass = badgeInfo.statusClass;
        const statusText = (badgeInfo.textLabel || 'Activo').toUpperCase();
        const usedText = ticket.used_at ? formatTicketDateTime(ticket.used_at) : '';

        const evName = ticket.event ? ticket.event.name : 'Entrada Reservent';
        const evLocation = ticket.event ? ticket.event.location : 'Ubicación del evento';
        let evDateStr = 'Fecha reservada';
        if (ticket.event && ticket.event.start_datetime) {
            evDateStr = formatTicketDateTime(ticket.event.start_datetime);
        }

        const { fullCode, shortSerial } = formatTicketCodes(ticket.ticket_code);

        const qrPayload = {
            ticketId: ticket.id,
            eventId: ticket.event ? ticket.event.id : 0,
            userId: ticket.user_id,
            validationCode: fullCode,
            status: ticket.status,
            timestamp: ticket.generated_at
        };
        const qrCodeUrl = ticket.qr_code_url || `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(JSON.stringify(qrPayload))}`;

        const parsed = ticket.event ? parseDescription(ticket.event.description || '') : { description: '', banner: '', price: null };
        const bannerUrl = parsed.banner;

        // Load images in parallel asynchronously
        const [bannerImg, qrImg] = await Promise.all([
            loadImage(bannerUrl),
            loadImage(qrCodeUrl)
        ]);

        try {
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();

            const cardW = 120;
            const cardH = 210;
            const x = (pdfWidth - cardW) / 2;
            const y = (pdfHeight - cardH) / 2;

            let badgeBg = [16, 185, 129];
            let badgeText = [255, 255, 255];
            if (ticket.status.toLowerCase() === 'used') {
                badgeBg = [148, 163, 184];
            } else if (ticket.status.toLowerCase() === 'cancelled') {
                badgeBg = [239, 68, 68];
            }

            // PAGE 1: FRONT FACE
            pdf.setFillColor(8, 7, 13);
            pdf.roundedRect(x, y, cardW, cardH, 8, 8, 'F');

            pdf.setDrawColor(159, 85, 255);
            pdf.setLineWidth(0.8);
            pdf.roundedRect(x, y, cardW, cardH, 8, 8, 'S');

            if (bannerImg) {
                pdf.addImage(bannerImg, 'JPEG', x + 5, y + 5, cardW - 10, 55, undefined, 'FAST');
            } else {
                pdf.setFillColor(18, 16, 36);
                pdf.roundedRect(x + 5, y + 5, cardW - 10, 55, 6, 6, 'F');
                pdf.setDrawColor(159, 85, 255);
                pdf.setLineWidth(0.2);
                for(let i = 0; i < 6; i++) {
                    pdf.line(x + 10 + (i * 18), y + 5, x + 30 + (i * 18), y + 60);
                }
            }

            pdf.setFont("Helvetica", "bold");
            pdf.setFontSize(22);
            pdf.setTextColor(255, 255, 255);
            pdf.text("Reservent", x + 10, y + 78);
            pdf.setTextColor(159, 85, 255);
            pdf.text(".", x + 10 + pdf.getTextWidth("Reservent"), y + 78);

            pdf.setFillColor(badgeBg[0], badgeBg[1], badgeBg[2]);
            pdf.roundedRect(x + cardW - 46, y + 70, 36, 9, 2, 2, 'F');
            pdf.setTextColor(badgeText[0], badgeText[1], badgeText[2]);
            pdf.setFontSize(9);
            pdf.setFont("Helvetica", "bold");
            pdf.text(statusText, x + cardW - 28, y + 76.5, { align: "center" });

            pdf.setFont("Helvetica", "bold");
            pdf.setFontSize(15);
            pdf.setTextColor(255, 255, 255);
            const wrappedTitle = pdf.splitTextToSize(evName.toUpperCase(), cardW - 20);
            pdf.text(wrappedTitle, x + 10, y + 95);

            const titleHeight = wrappedTitle.length * 6;
            let currentY = y + 95 + titleHeight + 2;

            pdf.setDrawColor(32, 28, 48);
            pdf.setLineWidth(0.3);
            pdf.line(x + 10, currentY, x + cardW - 10, currentY);
            currentY += 8;

            const drawDetailItem = (label, val, highlightColor = null) => {
                pdf.setFont("Helvetica", "normal");
                pdf.setFontSize(8.5);
                pdf.setTextColor(148, 163, 184);
                pdf.text(label, x + 10, currentY);
                currentY += 5.5;

                pdf.setFont("Helvetica", "bold");
                pdf.setFontSize(10.5);
                if (highlightColor) {
                    pdf.setTextColor(highlightColor[0], highlightColor[1], highlightColor[2]);
                } else {
                    pdf.setTextColor(255, 255, 255);
                }
                pdf.text(val, x + 10, currentY);
                currentY += 10;
            };

            drawDetailItem("LUGAR", evLocation);
            drawDetailItem("FECHA Y HORA", evDateStr);
            drawDetailItem("SERIAL DE TICKET", shortSerial, [251, 191, 36]);

            if (usedText) {
                drawDetailItem("ACCESO REGISTRADO EL", usedText, [16, 185, 129]);
            }

            pdf.setFont("Helvetica", "bold");
            pdf.setFontSize(10);
            pdf.setTextColor(159, 85, 255);
            pdf.text("TICKET DE ACCESO EXCLUSIVO", x + 10, y + cardH - 12);

            pdf.setFont("Helvetica", "italic");
            pdf.setFontSize(8);
            pdf.setTextColor(148, 163, 184);
            pdf.text("PRESENTAR EN PUERTA", x + cardW - 10, y + cardH - 12, { align: "right" });

            // PAGE 2: BACK FACE
            pdf.addPage();
            
            pdf.setFillColor(8, 7, 13);
            pdf.roundedRect(x, y, cardW, cardH, 8, 8, 'F');
            pdf.setDrawColor(159, 85, 255);
            pdf.setLineWidth(0.8);
            pdf.roundedRect(x, y, cardW, cardH, 8, 8, 'S');

            pdf.setFont("Helvetica", "bold");
            pdf.setFontSize(22);
            pdf.setTextColor(255, 255, 255);
            pdf.text("Reservent", x + 10, y + 20);
            pdf.setTextColor(159, 85, 255);
            pdf.text(".", x + 10 + pdf.getTextWidth("Reservent"), y + 20);

            pdf.setFillColor(badgeBg[0], badgeBg[1], badgeBg[2]);
            pdf.roundedRect(x + cardW - 46, y + 12, 36, 9, 2, 2, 'F');
            pdf.setTextColor(badgeText[0], badgeText[1], badgeText[2]);
            pdf.setFontSize(9);
            pdf.setFont("Helvetica", "bold");
            pdf.text(statusText, x + cardW - 28, y + 18.5, { align: "center" });

            pdf.setFillColor(255, 255, 255);
            pdf.roundedRect(x + (cardW - 64) / 2, y + 36, 64, 64, 4, 4, 'F');
            if (qrImg) {
                pdf.addImage(qrImg, 'PNG', x + (cardW - 60) / 2, y + 38, 60, 60, undefined, 'FAST');
            } else {
                pdf.setFillColor(240, 240, 240);
                pdf.rect(x + (cardW - 60) / 2, y + 38, 60, 60, 'F');
                pdf.setFont("Helvetica", "bold");
                pdf.setFontSize(10);
                pdf.setTextColor(100, 100, 100);
                pdf.text("QR NO DISPONIBLE", x + cardW / 2, y + 68, { align: "center" });
            }

            const barcodeDataUrl = getBarcodeDataUrl(fullCode);
            pdf.setFillColor(255, 255, 255);
            pdf.roundedRect(x + (cardW - 86) / 2, y + 115, 86, 26, 3, 3, 'F');
            if (barcodeDataUrl) {
                pdf.addImage(barcodeDataUrl, 'PNG', x + (cardW - 82) / 2, y + 117, 82, 22, undefined, 'FAST');
            }

            pdf.setFont("Helvetica", "normal");
            pdf.setFontSize(8);
            pdf.setTextColor(148, 163, 184);
            pdf.text("CÓDIGO DE VALIDACIÓN OFICIAL", x + cardW / 2, y + 155, { align: "center" });

            pdf.setFont("Courier", "bold");
            pdf.setFontSize(11);
            pdf.setTextColor(255, 255, 255);
            pdf.text(fullCode, x + cardW / 2, y + 162, { align: "center" });

            pdf.setDrawColor(32, 28, 48);
            pdf.setLineWidth(0.3);
            pdf.line(x + 15, y + 172, x + cardW - 15, y + 172);

            pdf.setFont("Helvetica", "normal");
            pdf.setFontSize(8.5);
            pdf.setTextColor(148, 163, 184);
            pdf.text(`Adquirido: ${dateStr}`, x + cardW / 2, y + 182, { align: "center" });

            if (usedText) {
                pdf.setTextColor(16, 185, 129);
                pdf.text(`Acceso registrado: ${usedText}`, x + cardW / 2, y + 189, { align: "center" });
            } else {
                pdf.text(`Estado: ${statusText}`, x + cardW / 2, y + 189, { align: "center" });
            }

            pdf.setFont("Helvetica", "normal");
            pdf.setFontSize(7.5);
            pdf.setTextColor(100, 110, 130);
            pdf.text("Este ticket es personal e intransferible. La copia o reventa anula el acceso.", x + cardW / 2, y + cardH - 12, { align: "center" });

            pdf.save(`Ticket_VIP_${shortSerial}.pdf`);
            showNotification("¡Ticket PDF VIP exportado con éxito!", true);
        } catch (err) {
            console.error("Error generating native PDF ticket:", err);
            showNotification("Error al exportar el ticket a PDF. Inténtalo de nuevo.", false);
        }
    };

    requestAnimationFrame(() => {
        if (myTicketsGrid) myTicketsGrid.innerHTML = markup;

        // Dynamically render barcodes using JsBarcode
        const renderBarcodes = () => {
            requestAnimationFrame(() => {
                document.querySelectorAll('.ticket-barcode-svg').forEach(svg => {
                    const code = svg.getAttribute('data-code');
                    if (code && typeof JsBarcode === 'function') {
                        try {
                            JsBarcode(svg, code, {
                                format: "CODE128",
                                lineColor: "var(--text-color)",
                                width: 1.5,
                                height: 40,
                                displayValue: false,
                                background: "transparent",
                                margin: 0
                            });
                        } catch (err) {
                            console.error("Error rendering barcode for ticket:", code, err);
                        }
                    }
                });
            });
        };

        renderBarcodes();

        // Self-healing JsBarcode loader polling loop if library isn't ready yet
        if (typeof JsBarcode !== 'function') {
            const barcodeInterval = setInterval(() => {
                if (typeof JsBarcode === 'function') {
                    renderBarcodes();
                    clearInterval(barcodeInterval);
                }
            }, 100);
            setTimeout(() => clearInterval(barcodeInterval), 6000);
        }
    });
}


async function copyTicketCode(code) {
    try {
        await navigator.clipboard.writeText(code);
        // showNotification(`Código copiado: ${code}`, true); // Removido a petición del usuario
    } catch {
        // showNotification(`Código: ${code}`, true);
    }
}

function toggleTicketFlip(event, element) {
    // If the ticket is temporarily locked from flipping, ignore the click
    if (element.dataset.flipLocked === "true") {
        return;
    }

    // Prevent flip if the click originated from the footer or an action button
    if (event && event.target && (event.target.closest('button') || event.target.closest('.ticket-footer-back') || event.target.closest('.btn-ticket-action'))) {
        return;
    }
    const inner = element.querySelector('.ticket-card-inner');
    if (inner) {
        inner.classList.toggle('flipped');
        
        // If flipped to the back, apply a 3-second lock to prevent accidental immediate flips
        if (inner.classList.contains('flipped')) {
            element.dataset.flipLocked = "true";
            
            // Show a tiny hint that it's locked so they don't think it's broken
            const footer = element.querySelector('.ticket-footer-back');
            if (footer) footer.style.opacity = '1';
            
            setTimeout(() => {
                element.dataset.flipLocked = "false";
            }, 3000); // 3 seconds lock
        }
    }
}

async function copyTicketCodeBack(event, code) {
    if (event) event.stopPropagation();
    if (window.isTouchScrolling) return; // Prevent accidental click during scroll
    await copyTicketCode(code);
}

async function cancelEvent(eventId) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(15,23,42,0.8);
        backdrop-filter: blur(8px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    modal.innerHTML = `
        <div style="
            background: linear-gradient(135deg, var(--card-bg, #1e293b), var(--surface, #0f172a));
            border-radius: 20px;
            padding: 2rem;
            width: 90%;
            max-width: 450px;
            box-shadow: var(--shadow-premium, 0 20px 60px rgba(0,0,0,0.5));
            animation: scaleInModal 0.25s cubic-bezier(0.16,1,0.3,1);
        ">
            <div style="text-align:center; margin-bottom: 1.5rem;">
                <div style="margin-bottom:0.75rem; display: flex; justify-content: center;">
                    <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                        <line x1="12" y1="9" x2="12" y2="13"></line>
                        <line x1="12" y1="17" x2="12.01" y2="17"></line>
                    </svg>
                </div>
                <h3 style="font-size:1.2rem; font-weight:700; color:var(--text-main, #f8fafc); margin-bottom:0.5rem;">Cancelar Evento</h3>
                <p style="font-size:0.9rem; color:var(--text-muted, #94a3b8); line-height:1.5;">¿Estás seguro de que deseas cancelar este evento? Esta acción es <strong style='color:#ef4444'>irreversible</strong>.</p>
            </div>
            <div style="display:flex; gap:0.75rem; justify-content:center;">
                <button id="cancelCancelBtn" style="flex:1; padding:0.75rem; border:1px solid var(--border-color, rgba(255,255,255,0.1)); border-radius:10px; background:transparent; color:var(--text-muted, #94a3b8); font-weight:600; cursor:pointer; font-size:0.9rem; font-family:inherit;">No, conservar</button>
                <button id="confirmCancelBtn" style="flex:1; padding:0.75rem; border:none; border-radius:10px; background:linear-gradient(135deg,#ef4444,#b91c1c); color:#fff; font-weight:700; cursor:pointer; font-size:0.9rem; font-family:inherit;">Sí, cancelar</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('#cancelCancelBtn').addEventListener('click', () => modal.remove());
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
    modal.querySelector('#confirmCancelBtn').addEventListener('click', async () => {
        const token = localStorage.getItem('reservent_token');
        if (!token) { logout(); modal.remove(); return; }
        modal.querySelector('#confirmCancelBtn').textContent = 'Cancelando...';
        modal.querySelector('#confirmCancelBtn').disabled = true;
        try {
            const response = await fetch(`${BASE_API_URL}/events/${eventId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok || response.status === 204 || response.status === 200) {
                modal.remove();
                showNotification('Evento cancelado correctamente', true);
                updateCreatorNavVisibility(currentUser);
                
                // Disparar animación instantánea
                if (window.notificationManager) {
                    window.notificationManager.smoothRemoveCard(eventId);
                }
                
                // Esperar a que termine la animación (0.5s) para recargar el listado
                setTimeout(() => {
                    if (localStorage.getItem('reservent_active_view') === 'myEventsView') {
                        fetchAndRenderMyEvents();
                    } else {
                        fetchAndRenderEvents();
                    }
                }, 500);
            } else {
                const data = await response.json().catch(() => ({}));
                showNotification(data.detail || 'No se pudo cancelar el evento. Es posible que tenga reservas confirmadas.', false);
                modal.remove();
            }
        } catch {
            showNotification('Error de conexión. Intenta de nuevo.', false);
            modal.remove();
        }
    });
}

// Make global for onclick attribute
window.copyTicketCode = copyTicketCode;
window.cancelEvent = cancelEvent;

// ============================================================
// Admin: Ticket Validator (RF_17)
// ============================================================
function resetValidatorView() {
    if (validationSerialInput) validationSerialInput.value = '';
    if (validationResultCard) validationResultCard.classList.add('hidden');
}

function renderValidatorState(state, data = {}) {
    if (!validationResultCard) return;

    // Ensure the card is visible by removing the hidden class
    validationResultCard.classList.remove('hidden');

    // Reset layout classes and add state class. We don't use 'stagger-item'
    // on validationResultCard to prevent it from getting stuck at opacity: 0.
    validationResultCard.className = 'validator-result-widget ' + state + '-state-card';

    // Trigger soft spring-like shake on invalid/error validation attempts
    validationResultCard.classList.remove('shake-anim');
    void validationResultCard.offsetWidth; // Force CSS reflow to re-trigger keyframes
    if (state === 'invalid') {
        validationResultCard.classList.add('shake-anim');
    }

    // Inject common background patterns and animations
    const backgroundHtml = `
        <div class="widget-mesh-grid"></div>
        <div class="widget-glow-orb"></div>
        <div class="hologram-sweep"></div>
        <div class="shimmer-sheen"></div>
    `;

    // Dynamic particles markup for visual premium effect
    const particlesHtml = `
        <div class="scanner-particles">
            <span class="particle p1"></span>
            <span class="particle p2"></span>
            <span class="particle p3"></span>
            <span class="particle p4"></span>
        </div>
    `;

    if (state === 'initial') {
        validationResultCard.innerHTML = `
            <div class="widget-mesh-grid"></div>
            <div class="widget-glow-orb"></div>
            <div class="hologram-sweep"></div>
            ${particlesHtml}
            <div class="scanner-container">
                <div class="scanner-glow"></div>
                <div class="scanner-viewfinder">
                    <div class="corner tl"></div>
                    <div class="corner tr"></div>
                    <div class="corner bl"></div>
                    <div class="corner br"></div>
                    <div class="laser-line"></div>
                </div>
            </div>
            <h3 class="widget-title">Esperando validación</h3>
            <p class="widget-subtitle">Escanea o ingresa un código serial para verificar el acceso.</p>
        `;
    } else if (state === 'valid') {
        const eventName = data.eventName || 'Evento VIP';
        const userName = data.userName || 'Usuario VIP';
        const location = data.location || 'Entrada Principal';
        
        // Generate initials for circular avatar
        const initials = userName
            .split(' ')
            .filter(n => n.length > 0)
            .map(n => n[0])
            .slice(0, 2)
            .join('')
            .toUpperCase() || 'VIP';

        // Compute access class dynamically
        let accessType = 'GENERAL';
        const nameLower = eventName.toLowerCase();
        if (nameLower.includes('backstage')) {
            accessType = 'BACKSTAGE';
        } else if (nameLower.includes('vip') || nameLower.includes('tour') || data.price >= 150000) {
            accessType = 'VIP PASS';
        } else if (nameLower.includes('premium') || data.price >= 90000) {
            accessType = 'PREMIUM ACCESS';
        }
        
        const formattedValidationDate = formatTicketDateTime(data.validationDate || new Date().toISOString());

        validationResultCard.innerHTML = `
            ${backgroundHtml}
            ${particlesHtml}
            <div class="valid-state-container">
                ${data.bannerUrl ? `<div class="state-banner-img" style="background-image: url('${data.bannerUrl}');"></div>` : ''}
                
                <div style="display: flex; flex-direction: row; align-items: center; justify-content: center; gap: 10px; margin-bottom: 0.6rem;">
                    <div class="result-circle-indicator success-glow" style="width: 48px; height: 48px; margin-bottom: 0;">
                        <svg class="success-checkmark" viewBox="0 0 52 52" style="width: 28px; height: 28px;">
                            <circle class="success-checkmark__circle" cx="26" cy="26" r="25" fill="none"/>
                            <path class="success-checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
                        </svg>
                    </div>
                    <div class="result-badge success-badge" style="margin-bottom: 0;">✔ ACCESO AUTORIZADO</div>
                </div>
                
                <h3 class="result-title text-success-color" style="font-size: 1.25rem !important; margin-bottom: 0.4rem !important;">TICKET VÁLIDO</h3>
                
                <div class="valid-avatar-row">
                    <div class="valid-avatar">${escapeHtml(initials)}</div>
                    <div style="display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 2px;">
                        <span class="valid-user-name">${escapeHtml(userName)}</span>
                        <span class="valid-user-email">${escapeHtml(data.userEmail || 'Correo no disponible')}</span>
                    </div>
                </div>
                
                <div class="valid-grid-details">
                    <div class="valid-grid-item" style="grid-column: span 2; border-bottom: 1px solid rgba(255,255,255,0.06); padding-bottom: 4px; display: flex; flex-direction: column;">
                        <span class="valid-grid-label">📅 Evento</span>
                        <span class="valid-grid-value" title="${escapeHtml(eventName)}" style="font-weight: 700;">${escapeHtml(eventName)}</span>
                    </div>
                    <div class="valid-grid-item">
                        <span class="valid-grid-label">🎟 Tipo Acceso</span>
                        <span class="valid-grid-value access-type-badge">${escapeHtml(accessType)}</span>
                    </div>
                    <div class="valid-grid-item">
                        <span class="valid-grid-label">📍 Zona / Puerta</span>
                        <span class="valid-grid-value">${escapeHtml(location)}</span>
                    </div>
                    <div class="valid-grid-item" style="grid-column: span 2; border-bottom: 1px solid rgba(255,255,255,0.06); padding-bottom: 4px; display: flex; flex-direction: column;">
                        <span class="valid-grid-label">🔑 Serial / Código</span>
                        <span class="valid-grid-value" style="font-family: monospace; font-size: 0.85rem; letter-spacing: 0.05em; color: #10b981; font-weight: 700;">${escapeHtml(data.ticketCode || 'N/A')}</span>
                    </div>
                    <div class="valid-grid-item" style="grid-column: span 2; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 8px; display: flex; flex-direction: row; justify-content: space-between; align-items: center;">
                        <div style="display: flex; flex-direction: column;">
                            <span class="valid-grid-label">🕒 Hora Validación</span>
                            <span class="valid-grid-value">${escapeHtml(formattedValidationDate)}</span>
                        </div>
                        <div class="valid-security-badge" style="margin-top: 0;">
                            🔐 QR VERIFICADO
                        </div>
                    </div>
                </div>
            </div>
        `;
    } else if (state === 'invalid') {
        validationResultCard.innerHTML = `
            ${backgroundHtml}
            ${particlesHtml}
            <div class="status-widget-layout invalid-state">
                <div class="tech-scanning-radar invalid-radar" style="width: 76px; height: 76px; border: 2px dashed rgba(239, 68, 68, 0.4); margin-bottom: 1rem; animation: rotateRadar 8s linear infinite; display: flex; align-items: center; justify-content: center; border-radius: 50%;">
                    <div class="result-circle-indicator error-glow" style="width: 60px; height: 60px; margin-bottom: 0; display: flex; align-items: center; justify-content: center; border-radius: 50%;">
                        <svg class="error-cross" viewBox="0 0 52 52" style="width: 32px; height: 32px;">
                            <circle class="error-cross__circle" cx="26" cy="26" r="25" fill="none"/>
                            <path class="error-cross__line-1" fill="none" d="M16 16 36 36"/>
                            <path class="error-cross__line-2" fill="none" d="M36 16 16 36"/>
                        </svg>
                    </div>
                </div>
                
                <div class="result-badge error-badge" style="margin-bottom: 0.6rem;">❌ CÓDIGO INVÁLIDO</div>
                
                <h3 class="result-title text-error-color" style="font-size: 1.25rem !important; margin-bottom: 0.4rem !important;">TICKET NO VÁLIDO</h3>
                
                <p class="result-description-text" style="font-size: 0.8rem; max-width: 250px; line-height: 1.4; margin-bottom: 0.8rem;">${escapeHtml(data.message || 'El ticket no existe o fue alterado.')}</p>
                
                ${data.ticketCode ? `
                <div class="valid-avatar-row" style="background: rgba(239, 68, 68, 0.04); border: 1px solid rgba(239, 68, 68, 0.1); margin-top: 4px; display: flex; flex-direction: row; align-items: center; text-align: left; width: 100%;">
                    <div class="valid-avatar" style="background: rgba(239, 68, 68, 0.15); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.25); display: flex; align-items: center; justify-content: center; border-radius: 50%; font-weight: bold; width: 38px; height: 38px; flex-shrink: 0; margin-right: 12px;">?</div>
                    <div style="display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 2px; width: calc(100% - 50px);">
                        <span class="valid-user-name" style="font-family: monospace; font-size: 0.85rem !important; color: var(--text-main) !important; word-break: break-all;">${escapeHtml(data.ticketCode)}</span>
                        <span class="valid-user-email" style="font-size: 0.76rem !important; color: var(--text-muted) !important;">Código Serial Escaneado</span>
                    </div>
                </div>
                ` : ''}
            </div>
        `;
    } else if (state === 'already_used') {
        const eventName = data.eventName || 'Evento VIP';
        const location = data.location || 'Entrada Principal';
        const userName = data.userName || 'Usuario VIP';
        
        // Generate initials for circular avatar
        const initials = userName
            .split(' ')
            .filter(n => n.length > 0)
            .map(n => n[0])
            .slice(0, 2)
            .join('')
            .toUpperCase() || 'VIP';
        
        const formattedUsedAt = formatTicketDateTime(data.usedAt || new Date().toISOString());

        validationResultCard.innerHTML = `
            ${backgroundHtml}
            ${particlesHtml}
            <div class="status-widget-layout warning-state">
                ${data.bannerUrl ? `<div class="state-banner-img" style="background-image: url('${data.bannerUrl}');"></div>` : ''}
                
                <div style="display: flex; flex-direction: row; align-items: center; justify-content: center; gap: 10px; margin-bottom: 0.6rem;">
                    <div class="result-circle-indicator warning-glow" style="width: 48px; height: 48px; margin-bottom: 0; display: flex; align-items: center; justify-content: center; border-radius: 50%;">
                        <svg class="warning-triangle" viewBox="0 0 52 52" style="width: 28px; height: 28px;">
                            <circle class="warning-triangle__circle" cx="26" cy="26" r="25" fill="none"/>
                            <path class="warning-triangle__path" fill="none" d="M26 14v16M26 36h.01"/>
                        </svg>
                    </div>
                    <div class="result-badge warning-badge" style="margin-bottom: 0;">⚠️ YA REGISTRADO</div>
                </div>
                
                <h3 class="result-title text-warning-color" style="font-size: 1.25rem !important; margin-bottom: 0.4rem !important;">YA UTILIZADO</h3>
                
                <p class="result-description-text" style="font-size: 0.78rem; line-height: 1.4; margin-bottom: 0.5rem; max-width: 260px;">${escapeHtml(data.message || 'Este ticket ya fue utilizado anteriormente.')}</p>
                
                <div class="valid-avatar-row" style="background: rgba(245, 158, 11, 0.04); border: 1px solid rgba(245, 158, 11, 0.1); display: flex; flex-direction: row; align-items: center; text-align: left; width: 100%;">
                    <div class="valid-avatar" style="background: rgba(245, 158, 11, 0.15); color: #f59e0b; border: 1px solid rgba(245, 158, 11, 0.25); display: flex; align-items: center; justify-content: center; border-radius: 50%; font-weight: bold; width: 38px; height: 38px; flex-shrink: 0; margin-right: 12px;">${escapeHtml(initials)}</div>
                    <div style="display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 2px;">
                        <span class="valid-user-name">${escapeHtml(userName)}</span>
                        <span class="valid-user-email">${escapeHtml(data.userEmail || 'Correo no disponible')}</span>
                    </div>
                </div>
                
                <div class="used-grid-details" style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; width: 100%; border-top: 1px solid rgba(245, 158, 11, 0.1); padding-top: 8px; margin-top: 4px;">
                    <div class="valid-grid-item" style="grid-column: span 2; border-bottom: 1px solid rgba(245, 158, 11, 0.06); padding-bottom: 6px; display: flex; flex-direction: column;">
                        <span class="valid-grid-label">📅 Evento</span>
                        <span class="valid-grid-value" title="${escapeHtml(eventName)}" style="font-weight: 700;">${escapeHtml(eventName)}</span>
                    </div>
                    <div class="valid-grid-item" style="grid-column: span 2; border-bottom: 1px solid rgba(245, 158, 11, 0.06); padding-bottom: 6px; display: flex; flex-direction: column;">
                        <span class="valid-grid-label">🔑 Serial / Código</span>
                        <span class="valid-grid-value" style="font-family: monospace; font-size: 0.85rem; letter-spacing: 0.05em; color: #f59e0b; font-weight: 700;">${escapeHtml(data.ticketCode || 'N/A')}</span>
                    </div>
                    <div class="valid-grid-item" style="grid-column: span 2; border-bottom: 1px solid rgba(245, 158, 11, 0.06); padding-bottom: 6px; display: flex; flex-direction: column;">
                        <span class="valid-grid-label">🕒 Acceso Registrado</span>
                        <span class="valid-grid-value" style="color: var(--warning, #f59e0b); font-weight: 700;">${escapeHtml(formattedUsedAt)}</span>
                    </div>
                    <div class="valid-grid-item" style="grid-column: span 2; border-top: 1px solid rgba(245, 158, 11, 0.06); padding-top: 6px; display: flex; flex-direction: column;">
                        <span class="valid-grid-label">📍 Puerta Validada</span>
                        <span class="valid-grid-value">${escapeHtml(location)}</span>
                    </div>
                </div>
            </div>
        `;
    } else if (state === 'blocked') {
        const eventName = data.eventName || 'Evento VIP';
        const location = data.location || 'Entrada Principal';
        const userName = data.userName || 'Usuario VIP';
        
        // Generate initials for circular avatar
        const initials = userName
            .split(' ')
            .filter(n => n.length > 0)
            .map(n => n[0])
            .slice(0, 2)
            .join('')
            .toUpperCase() || 'VIP';

        validationResultCard.innerHTML = `
            ${backgroundHtml}
            ${particlesHtml}
            <div class="status-widget-layout blocked-state">
                ${data.bannerUrl ? `<div class="state-banner-img" style="background-image: url('${data.bannerUrl}');"></div>` : ''}
                
                <div style="display: flex; flex-direction: row; align-items: center; justify-content: center; gap: 10px; margin-bottom: 0.6rem;">
                    <div class="result-circle-indicator blocked-glow" style="width: 48px; height: 48px; margin-bottom: 0; display: flex; align-items: center; justify-content: center; border-radius: 50%;">
                        <svg class="blocked-lock" viewBox="0 0 52 52" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" style="width: 28px; height: 28px; stroke: #ec4899;">
                            <circle class="blocked-lock__circle" cx="26" cy="26" r="25" fill="none"/>
                            <rect x="18" y="24" width="16" height="12" rx="2" ry="2"/>
                            <path class="lock-arch" d="M21 24v-5a5 5 0 0 1 10 0v5"/>
                        </svg>
                    </div>
                    <div class="result-badge blocked-badge" style="margin-bottom: 0;">🔒 TICKET BLOQUEADO</div>
                </div>
                
                <h3 class="result-title text-blocked-color" style="font-size: 1.25rem !important; margin-bottom: 0.4rem !important;">TICKET CANCELADO</h3>
                
                <p class="result-description-text" style="font-size: 0.78rem; line-height: 1.4; margin-bottom: 0.5rem; max-width: 260px;">${escapeHtml(data.message || 'Este ticket ha sido cancelado o suspendido.')}</p>
                
                ${data.userName ? `
                <div class="valid-avatar-row" style="background: rgba(236, 72, 153, 0.04); border: 1px solid rgba(236, 72, 153, 0.1); display: flex; flex-direction: row; align-items: center; text-align: left; width: 100%;">
                    <div class="valid-avatar" style="background: rgba(236, 72, 153, 0.15); color: #ec4899; border: 1px solid rgba(236, 72, 153, 0.25); display: flex; align-items: center; justify-content: center; border-radius: 50%; font-weight: bold; width: 38px; height: 38px; flex-shrink: 0; margin-right: 12px;">${escapeHtml(initials)}</div>
                    <div style="display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 2px;">
                        <span class="valid-user-name">${escapeHtml(userName)}</span>
                        <span class="valid-user-email">${escapeHtml(data.userEmail || 'Correo no disponible')}</span>
                    </div>
                </div>
                ` : ''}
                
                <div class="used-grid-details" style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; width: 100%; border-top: 1px solid rgba(236, 72, 153, 0.1); padding-top: 8px; margin-top: 4px;">
                    <div class="valid-grid-item" style="grid-column: span 2; border-bottom: 1px solid rgba(236, 72, 153, 0.06); padding-bottom: 6px; display: flex; flex-direction: column;">
                        <span class="valid-grid-label">📅 Evento</span>
                        <span class="valid-grid-value" title="${escapeHtml(eventName)}" style="font-weight: 700;">${escapeHtml(eventName)}</span>
                    </div>
                    <div class="valid-grid-item" style="grid-column: span 2; border-bottom: 1px solid rgba(236, 72, 153, 0.06); padding-bottom: 6px; display: flex; flex-direction: column;">
                        <span class="valid-grid-label">🔑 Serial / Código</span>
                        <span class="valid-grid-value" style="font-family: monospace; font-size: 0.85rem; letter-spacing: 0.05em; color: #ec4899; font-weight: 700;">${escapeHtml(data.ticketCode || 'N/A')}</span>
                    </div>
                    <div class="valid-grid-item">
                        <span class="valid-grid-label">📍 Puerta / Entrada</span>
                        <span class="valid-grid-value">${escapeHtml(location)}</span>
                    </div>
                    <div class="valid-grid-item">
                        <span class="valid-grid-label">⚠️ Estado Acceso</span>
                        <span class="valid-grid-value" style="color: #ec4899; font-weight: bold;">REVOCADO</span>
                    </div>
                </div>
            </div>
        `;
    }
}

if (validatorForm) {
    validatorForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('reservent_token');
        if (!token) { logout(); return; }

        const code = validationSerialInput ? validationSerialInput.value.trim() : '';
        if (!code) {
            showNotification('Por favor ingresa un código de ticket', false);
            return;
        }

        setLoader(true);
        try {
            const response = await fetch(`${BASE_API_URL}/tickets/${encodeURIComponent(code)}/validate`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await response.json();

            if (response.ok) {
                const isValid = data.valid;
                if (isValid) {
                    renderValidatorState('valid', {
                        eventName: data.ticket?.event?.name || data.ticket?.event?.title,
                        userName: data.ticket?.user?.name,
                        userEmail: data.ticket?.user?.email,
                        ticketCode: data.ticket?.ticket_code,
                        bannerUrl: data.ticket?.event?.description ? parseDescription(data.ticket.event.description).banner : null,
                        location: data.ticket?.event?.location || 'Entrada Principal',
                        price: data.ticket?.event?.description ? parseDescription(data.ticket.event.description).price : null,
                        validationDate: data.ticket?.used_at || new Date().toISOString()
                    });
                } else {
                    if (data.status === 'already_used') {
                        renderValidatorState('already_used', {
                            eventName: data.ticket?.event?.name || data.ticket?.event?.title,
                            location: data.ticket?.event?.location || 'Entrada Principal',
                            usedAt: data.ticket?.used_at || new Date().toISOString(),
                            userName: data.ticket?.user?.name,
                            userEmail: data.ticket?.user?.email,
                            ticketCode: data.ticket?.ticket_code,
                            bannerUrl: data.ticket?.event?.description ? parseDescription(data.ticket.event.description).banner : null,
                            message: data.message
                        });
                    } else if (data.status === 'cancelled') {
                        renderValidatorState('blocked', {
                            eventName: data.ticket?.event?.name || data.ticket?.event?.title,
                            location: data.ticket?.event?.location || 'Entrada Principal',
                            message: data.message || 'Este ticket ha sido cancelado o revocado en el sistema de Reservent.',
                            userName: data.ticket?.user?.name,
                            userEmail: data.ticket?.user?.email,
                            ticketCode: data.ticket?.ticket_code,
                            bannerUrl: data.ticket?.event?.description ? parseDescription(data.ticket.event.description).banner : null
                        });
                    } else {
                        renderValidatorState('invalid', {
                            message: data.message || 'El código serial no se encuentra registrado en el sistema. Asegúrate de haber digitado correctamente los caracteres.',
                            ticketCode: code
                        });
                    }
                }
            } else {
                if (response.status === 403) {
                    renderValidatorState('blocked', {
                        message: data.detail || 'No tienes permiso para validar tickets de un evento que no creaste.',
                        ticketCode: code
                    });
                } else {
                    renderValidatorState('invalid', {
                        message: data.detail || data.message || 'Error al procesar la validación.',
                        ticketCode: code
                    });
                }
            }
        } catch (error) {
            renderValidatorState('invalid', {
                message: 'No se pudo conectar con el servidor. Verifica tu conexión de red.',
                ticketCode: code
            });
        } finally {
            setLoader(false);
        }
    });
}

// ============================================================
// Utility Functions
// ============================================================
function formatTicketDateTime(dateTimeStr) {
    if (!dateTimeStr) return '';
    const date = new Date(dateTimeStr);
    if (isNaN(date.getTime())) return dateTimeStr;
    const day = date.getDate();
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${day} ${month} ${year} • ${hours}:${minutes} ${ampm}`;
}

function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Make global for onclick attribute
window.openCheckout = openCheckout;
window.openEventForm = openEventForm;
window.fetchAndRenderEvents = fetchAndRenderEvents;

// ============================================================
// Reservent Mail Sandbox Panel Controller
// ============================================================
function triggerSandboxMailNotification(email, code) {
    if (!sandboxMailPanel || !sandboxMailTo || !sandboxMailCode) return;
    sandboxMailTo.textContent = `Para: ${email}`;
    sandboxMailCode.textContent = code;
    sandboxMailPanel.classList.add('active');
}

// Close Sandbox Panel Listener
if (closeSandboxMailBtn) {
    closeSandboxMailBtn.addEventListener('click', () => {
        sandboxMailPanel.classList.remove('active');
    });
}

// Copy OTP listeners
function copyOtpToClipboard() {
    if (!sandboxMailCode) return;
    const code = sandboxMailCode.textContent.trim();
    navigator.clipboard.writeText(code).then(() => {
        showNotification('Código OTP copiado al portapapeles', true);
    }).catch(err => {
        showNotification('Error al copiar el código', false);
    });
}

if (copySandboxCodeBtn) {
    copySandboxCodeBtn.addEventListener('click', copyOtpToClipboard);
}
if (sandboxMailCode) {
    sandboxMailCode.addEventListener('click', copyOtpToClipboard);
}

// ============================================================
// Interactive Credit Card & Form Input formatting listeners
// ============================================================
if (paymentCardNumber) {
    paymentCardNumber.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        // Format as xxxx xxxx xxxx xxxx
        let formatted = '';
        for (let i = 0; i < value.length; i++) {
            if (i > 0 && i % 4 === 0) formatted += ' ';
            formatted += value[i];
        }
        e.target.value = formatted;
        
        if (cardDisplayNumber) {
            cardDisplayNumber.textContent = formatted || '•••• •••• •••• ••••';
        }
    });
}

if (paymentHolderName) {
    paymentHolderName.addEventListener('input', (e) => {
        let value = e.target.value.toUpperCase();
        if (cardDisplayHolder) {
            cardDisplayHolder.textContent = value || 'JUAN PEREZ';
        }
    });
}

if (paymentExpiry) {
    paymentExpiry.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 2) {
            value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        e.target.value = value;
        if (cardDisplayExpiry) {
            cardDisplayExpiry.textContent = value || 'MM/AA';
        }
    });
}

if (paymentCvv) {
    paymentCvv.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        e.target.value = value;
        if (cardDisplayCvv) {
            cardDisplayCvv.textContent = '•'.repeat(value.length) || '•••';
        }
    });
    
    paymentCvv.addEventListener('focus', () => {
        if (interactiveCard) {
            interactiveCard.classList.add('flipped');
        }
    });
    
    paymentCvv.addEventListener('blur', () => {
        if (interactiveCard) {
            interactiveCard.classList.remove('flipped');
        }
    });
}

// ============================================================
// Event Admin Dashboard View Controller
// ============================================================
let currentDashboardEventId = null;
let dashboardBuyers = [];
let dashboardBuyersFiltered = [];
let dashboardBuyersPage = 1;
const buyersPerPage = 5;

async function openEventAdminDashboard(eventId) {
    eventDashboardBackView = localStorage.getItem('reservent_active_view') === 'myEventsView' ? 'myEventsView' : 'eventsGridView';

    const token = localStorage.getItem('reservent_token');
    if (!token) { logout(); return; }

    currentDashboardEventId = eventId;
    localStorage.setItem('reservent_admin_event_id', eventId);
    dashboardBuyersPage = 1;

    setLoader(true);
    try {
        const evResponse = await fetch(`${BASE_API_URL}/events/${eventId}`);
        if (!evResponse.ok) throw new Error('Error al cargar el evento');
        const event = await evResponse.json();

        const dashboardEventName = document.getElementById('dashboardEventName');
        const dashboardEventDate = document.getElementById('dashboardEventDate');
        const dashboardEventStatus = document.getElementById('dashboardEventStatus');
        const dashboardEventLocation = document.getElementById('dashboardEventLocation');

        if (dashboardEventName) dashboardEventName.textContent = event.name;
        
        let evDateStr = 'Fecha y hora no disponibles';
        if (event.start_datetime) {
            const evDate = new Date(event.start_datetime);
            evDateStr = evDate.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + 
                        ' a las ' + 
                        evDate.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', hour12: false }) + ' hs';
        }
        if (dashboardEventDate) dashboardEventDate.textContent = evDateStr;
        
        if (dashboardEventStatus) {
            dashboardEventStatus.textContent = {
                available: 'Disponible',
                sold_out: 'Agotado',
                finished: 'Finalizado',
                cancelled: 'Cancelado'
            }[event.status] || event.status;
            dashboardEventStatus.className = 'event-status-badge ' + {
                available: 'badge-available',
                sold_out: 'badge-soldout',
                finished: 'badge-finished',
                cancelled: 'badge-finished'
            }[event.status];
        }
        if (dashboardEventLocation) dashboardEventLocation.textContent = event.location || 'Sin ubicación';

        const statsResponse = await fetch(`${BASE_API_URL}/events/${eventId}/admin-stats`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!statsResponse.ok) throw new Error('Error al cargar estadísticas');
        const stats = await statsResponse.json();

        document.getElementById('statTotalCapacity').textContent = stats.total_capacity;
        
        const statAvailable = document.getElementById('statAvailableCapacity');
        statAvailable.textContent = stats.available_capacity;
        statAvailable.style.color = stats.available_capacity > 0 ? 'var(--success)' : 'var(--danger)';
        
        document.getElementById('statTicketsSold').textContent = stats.tickets_sold;
        document.getElementById('statOccupancyPercentage').textContent = stats.occupancy_percentage.toFixed(1) + '%';
        document.getElementById('statPendingReservations').textContent = stats.pending_reservations_count;
        document.getElementById('statConfirmedReservations').textContent = stats.confirmed_reservations_count;
        document.getElementById('statRevenue').textContent = `$${Math.round(stats.revenue).toLocaleString("es-CO")} COP`;
        document.getElementById('statValidationsCount').textContent = stats.validations_count;

        const buyersResponse = await fetch(`${BASE_API_URL}/events/${eventId}/buyers`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!buyersResponse.ok) throw new Error('Error al cargar compradores');
        dashboardBuyers = await buyersResponse.json();

        const buyerSearchInput = document.getElementById('buyerSearchInput');
        const buyerStatusFilter = document.getElementById('buyerStatusFilter');
        if (buyerSearchInput) buyerSearchInput.value = '';
        if (buyerStatusFilter) buyerStatusFilter.value = '';

        applyBuyerFiltersAndRender();

        const dashboardValidationResultCard = document.getElementById('dashboardValidationResultCard');
        if (dashboardValidationResultCard) dashboardValidationResultCard.classList.add('hidden');
        const dashboardValidationInput = document.getElementById('dashboardValidationInput');
        if (dashboardValidationInput) dashboardValidationInput.value = '';

        switchView('eventAdminDashboardView');

    } catch (err) {
        showNotification(err.message || 'Error de conexión', false);
    } finally {
        setLoader(false);
    }
}

function applyBuyerFiltersAndRender() {
    const searchVal = document.getElementById('buyerSearchInput')?.value.trim().toLowerCase() || '';
    const statusVal = document.getElementById('buyerStatusFilter')?.value || '';

    dashboardBuyersFiltered = dashboardBuyers.filter(b => {
        const matchesSearch = !searchVal || 
            b.buyer_name.toLowerCase().includes(searchVal) || 
            b.buyer_email.toLowerCase().includes(searchVal) || 
            b.ticket_code.toLowerCase().includes(searchVal);
        const matchesStatus = !statusVal || b.ticket_status === statusVal;
        return matchesSearch && matchesStatus;
    });

    renderBuyerTable();
}

function renderBuyerTable() {
    const tbody = document.getElementById('buyerTableBody');
    if (!tbody) return;

    if (dashboardBuyersFiltered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 2rem; color: var(--text-muted);">
                    No se encontraron compradores que coincidan con los filtros.
                </td>
            </tr>
        `;
        document.getElementById('buyerTablePaginationInfo').textContent = 'Mostrando 0 de 0 compradores';
        document.getElementById('buyerPrevPageBtn').disabled = true;
        document.getElementById('buyerNextPageBtn').disabled = true;
        return;
    }

    const totalPages = Math.ceil(dashboardBuyersFiltered.length / buyersPerPage);
    if (dashboardBuyersPage > totalPages) dashboardBuyersPage = totalPages;
    if (dashboardBuyersPage < 1) dashboardBuyersPage = 1;

    const startIdx = (dashboardBuyersPage - 1) * buyersPerPage;
    const endIdx = startIdx + buyersPerPage;
    const pageBuyers = dashboardBuyersFiltered.slice(startIdx, endIdx);

    tbody.innerHTML = pageBuyers.map(b => {
        let statusBadge = '';
        if (b.ticket_status === 'active') {
            statusBadge = '<span class="event-status-badge badge-available" style="font-size:0.7rem; padding: 2px 8px;">Activo</span>';
        } else if (b.ticket_status === 'used') {
            statusBadge = '<span class="event-status-badge badge-soldout" style="font-size:0.7rem; padding: 2px 8px; background: rgba(59, 130, 246, 0.15); color: #93c5fd; border: 1px solid rgba(59, 130, 246, 0.25);">Usado</span>';
        } else {
            statusBadge = '<span class="event-status-badge badge-finished" style="font-size:0.7rem; padding: 2px 8px;">Cancelado</span>';
        }

        return `
            <tr style="border-bottom: 1px solid rgba(255,255,255,0.03); color: var(--text-main);">
                <td style="padding: 0.75rem 0.5rem; font-weight: 500;">${escapeHtml(b.buyer_name)}</td>
                <td style="padding: 0.75rem 0.5rem; font-size:0.8rem; color: var(--text-muted);">${escapeHtml(b.buyer_email)}</td>
                <td style="padding: 0.75rem 0.5rem; text-align: center;">${b.quantity}</td>
                <td style="padding: 0.75rem 0.5rem; text-align: center; font-family: monospace; font-size:0.8rem; letter-spacing:0.3px;">
                    <a href="#" onclick="copyTicketCode('${escapeHtml(b.ticket_code)}'); return false;" style="color: var(--primary); text-decoration: none;" title="Haga clic para copiar">${escapeHtml(b.ticket_code.slice(0, 12))}...</a>
                </td>
                <td style="padding: 0.75rem 0.5rem; text-align: center;">${statusBadge}</td>
            </tr>
        `;
    }).join('');

    const currentCount = dashboardBuyersFiltered.length;
    const actualEndIdx = Math.min(endIdx, currentCount);
    document.getElementById('buyerTablePaginationInfo').textContent = `Mostrando ${startIdx + 1}-${actualEndIdx} de ${currentCount} compradores`;

    document.getElementById('buyerPrevPageBtn').disabled = dashboardBuyersPage === 1;
    document.getElementById('buyerNextPageBtn').disabled = dashboardBuyersPage === totalPages;
}

// Bind Global click handler for inline onclick calls
window.openEventAdminDashboard = openEventAdminDashboard;

// Event Listeners Setup
document.getElementById('backToEventsFromDashboard')?.addEventListener('click', (e) => {
    e.preventDefault();
    if (eventDashboardBackView === 'myEventsView') {
        loadMyEventsView();
    } else {
        loadEventsView();
    }
});

document.getElementById('buyerSearchInput')?.addEventListener('input', debounce(() => {
    dashboardBuyersPage = 1;
    applyBuyerFiltersAndRender();
}, 250));

document.getElementById('buyerStatusFilter')?.addEventListener('change', () => {
    dashboardBuyersPage = 1;
    applyBuyerFiltersAndRender();
});

document.getElementById('buyerPrevPageBtn')?.addEventListener('click', () => {
    if (dashboardBuyersPage > 1) {
        dashboardBuyersPage--;
        renderBuyerTable();
    }
});

document.getElementById('buyerNextPageBtn')?.addEventListener('click', () => {
    const totalPages = Math.ceil(dashboardBuyersFiltered.length / buyersPerPage);
    if (dashboardBuyersPage < totalPages) {
        dashboardBuyersPage++;
        renderBuyerTable();
    }
});

document.getElementById('dashboardValidatorForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const codeInput = document.getElementById('dashboardValidationInput');
    if (!codeInput) return;
    const code = codeInput.value.trim();
    if (!code) return;

    const token = localStorage.getItem('reservent_token');
    if (!token) { logout(); return; }

    setLoader(true);
    try {
        const response = await fetch(`${BASE_API_URL}/tickets/${encodeURIComponent(code)}/validate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });

        const data = await response.json();
        
        const resultCard = document.getElementById('dashboardValidationResultCard');
        const resultIcon = document.getElementById('dashValResultIcon');
        const resultStatus = document.getElementById('dashValResultStatus');
        const resultDetails = document.getElementById('dashValResultDetails');

        if (resultCard) {
            resultCard.classList.remove('hidden');
            
            if (response.ok && data.valid) {
                resultStatus.textContent = 'Ticket Válido';
                resultDetails.textContent = data.message || '¡Acceso concedido con éxito!';
                resultDetails.style.color = 'var(--text-muted)';
                resultStatus.style.color = 'var(--success)';
                resultIcon.style.background = 'rgba(16, 185, 129, 0.15)';
                resultIcon.innerHTML = `
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" style="width: 24px; height: 24px; color: var(--success);">
                        <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                `;
                showNotification('Ticket validado con éxito', true);
            } else {
                resultDetails.textContent = data.message || 'Código de ticket no registrado o no válido.';
                resultDetails.style.color = 'var(--text-muted)';
                resultStatus.style.color = 'var(--danger)';
                resultIcon.style.background = 'rgba(239, 68, 68, 0.15)';
                resultIcon.innerHTML = `
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" style="width: 24px; height: 24px; color: var(--danger);">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                `;
                
                if (data.status === 'already_used' || data.message?.includes('utilizado')) {
                    resultStatus.textContent = 'Ticket Ya Utilizado';
                } else if (data.status === 'cancelled') {
                    resultStatus.textContent = 'Ticket Cancelado';
                } else {
                    resultStatus.textContent = 'Ticket Inválido';
                }
                showNotification(data.message || 'Validación fallida', false);
            }
        }

        if (response.ok && currentDashboardEventId) {
            const statsResponse = await fetch(`${BASE_API_URL}/events/${currentDashboardEventId}/admin-stats`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (statsResponse.ok) {
                const stats = await statsResponse.json();
                document.getElementById('statValidationsCount').textContent = stats.validations_count;
            }

            const buyersResponse = await fetch(`${BASE_API_URL}/events/${currentDashboardEventId}/buyers`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (buyersResponse.ok) {
                dashboardBuyers = await buyersResponse.json();
                applyBuyerFiltersAndRender();
            }
        }

    } catch (err) {
        showNotification('Error al validar ticket', false);
    } finally {
        setLoader(false);
    }
});

// ============================================================
// App Initialization
// ============================================================
function hideLoadingScreen() {
    const screen = document.getElementById('appLoadingScreen');
    if (screen) {
        screen.classList.add('fade-out');
        document.body.classList.add('loaded'); // Trigger fade-in of the rest of the app
        setTimeout(() => {
            screen.remove();
        }, 500);
    }
}

const btnHamburger = document.getElementById('btnHamburger');
if (btnHamburger && headerNav) {
    btnHamburger.addEventListener('click', () => {
        const isOpen = headerNav.classList.contains('mobile-open');
        if (isOpen) {
            headerNav.classList.remove('mobile-open');
            GlobalOverlayManager.hide();
        } else {
            headerNav.classList.add('mobile-open');
            GlobalOverlayManager.show('mobileNav', true); // Elevate header for mobile menu
        }
    });
}

// High-performance scroll tracking for premium navbar class toggling
let isScrolling = false;
const cachedMainHeader = document.getElementById('mainHeader');
window.addEventListener('scroll', () => {
    if (!isScrolling) {
        window.requestAnimationFrame(() => {
            const headerEl = cachedMainHeader || document.getElementById('mainHeader');
            if (headerEl) {
                if (window.scrollY > 20) {
                    headerEl.classList.add('scrolled');
                } else {
                    headerEl.classList.remove('scrolled');
                }
            }
            isScrolling = false;
        });
        isScrolling = true;
    }
}, { passive: true });

document.addEventListener('DOMContentLoaded', async () => {
    // Apply saved theme
    const savedTheme = localStorage.getItem('reservent_theme') || 'dark';
    applyTheme(savedTheme);

    const token = localStorage.getItem('reservent_token');
    if (token) {
        // Read cached user details instantly to prevent flickering/hiding options on page load
        const cachedId = localStorage.getItem('reservent_user_id');
        const cachedName = localStorage.getItem('reservent_user_name');
        const cachedEmail = localStorage.getItem('reservent_user_email');
        const cachedRole = localStorage.getItem('reservent_user_role');
        const cachedInitials = localStorage.getItem('reservent_user_initials');
        
        if (cachedName && cachedEmail && cachedRole) {
            currentUser = {
                id: cachedId ? parseInt(cachedId, 10) : null,
                name: cachedName,
                email: cachedEmail,
                role: cachedRole
            };
            if (headerAvatar) headerAvatar.textContent = cachedInitials || 'U';
            
            // Render the authenticated header immediately
            const savedView = localStorage.getItem('reservent_active_view') || 'eventsGridView';
            updateHeaderUI(savedView);
        }
        
        await loadDashboard(true);
    } else {
        currentUser = null;
        await loadEventsView();
    }
    hideLoadingScreen();
});


// ============================================================
// Premium Select Initialization
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    initPremiumSelect();
});

// Also re-init if views change (just in case)
const originalSwitchViewForSelect = window.switchView;
if (typeof originalSwitchViewForSelect === 'function') {
    window.switchView = function(viewId) {
        originalSwitchViewForSelect(viewId);
        if (viewId === 'eventAdminDashboardView') {
            initPremiumSelect();
        }
    }
}

function initPremiumSelect() {
    const customSelect = document.getElementById('buyerStatusCustomSelect');
    const hiddenSelect = document.getElementById('buyerStatusFilter');
    
    if (!customSelect || !hiddenSelect || customSelect.dataset.initialized) return;
    
    const trigger = customSelect.querySelector('.premium-select-trigger');
    const valueDisplay = customSelect.querySelector('.premium-select-value');
    const options = customSelect.querySelectorAll('.premium-select-option');
    
    // Sync UI with initial native select value
    updateUISelection(hiddenSelect.value);

    // Toggle dropdown
    trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = customSelect.classList.contains('open');
        // Close any other open selects
        document.querySelectorAll('.premium-select-container').forEach(el => el.classList.remove('open'));
        if (!isOpen) {
            customSelect.classList.add('open');
        }
    });

    // Handle option click
    options.forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            const val = option.dataset.value;
            
            // Update UI
            updateUISelection(val);
            
            // Update hidden select and trigger change
            if (hiddenSelect.value !== val) {
                hiddenSelect.value = val;
                hiddenSelect.dispatchEvent(new Event('change', { bubbles: true }));
            }
            
            customSelect.classList.remove('open');
        });
    });

    // Close on outside click
    document.addEventListener('click', () => {
        customSelect.classList.remove('open');
    });

    function updateUISelection(val) {
        options.forEach(opt => {
            opt.classList.remove('selected');
            if (opt.dataset.value === val) {
                opt.classList.add('selected');
                valueDisplay.textContent = opt.textContent;
            }
        });
        
        if (val === "") {
            customSelect.classList.add('is-placeholder');
        } else {
            customSelect.classList.remove('is-placeholder');
        }
    }
    
    // Listen to native select changes (e.g. from app.js clearing filters)
    hiddenSelect.addEventListener('change', (e) => {
        updateUISelection(e.target.value);
    });

    customSelect.dataset.initialized = 'true';
}
// If already loaded
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    initPremiumSelect();
}


// ============================================================
// PREMIUM INTERACTIVE LEGAL MODALS SYSTEM
// ============================================================

const LEGAL_CONTENT = {
    terms: `
        <div class="legal-header">
            <div class="legal-header-icon terms-color">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            </div>
            <div>
                <h2 class="legal-title">Términos y Condiciones de Reservent</h2>
                <p class="legal-date">Última actualización: 23 de mayo, 2026</p>
            </div>
        </div>
        <div class="legal-scroll-area">
            <p class="legal-intro">Bienvenido a Reservent. Al acceder y utilizar nuestra plataforma de venta de tickets digitales y servicios VIP, usted acepta cumplir y estar sujeto a los siguientes términos y condiciones de servicio. Por favor, léalos detenidamente.</p>
            
            <div class="legal-section">
                <h3 class="legal-section-title"><span class="section-num">1</span> Uso Correcto de la Plataforma</h3>
                <p>El acceso a Reservent está limitado exclusivamente a fines personales y comerciales autorizados. Queda estrictamente prohibido utilizar sistemas automatizados (bots, crawlers o scripts) para extraer información, realizar reservas masivas o perturbar el correcto funcionamiento de nuestros servidores de validación digital.</p>
            </div>

            <div class="legal-section">
                <h3 class="legal-section-title"><span class="section-num">2</span> Compra y Uso de Tickets Digitales</h3>
                <p>Todas las reservas y compras de tickets en la plataforma son definitivas. Los tickets son digitales y están vinculados de manera segura a la identidad del comprador. El usuario es responsable de mantener la confidencialidad de su cuenta y de los accesos provistos para la descarga de sus entradas.</p>
            </div>

            <div class="legal-section">
                <h3 class="legal-section-title"><span class="section-num">3</span> Prohibición de Reventa Fraudulenta</h3>
                <p>Reservent es una plataforma VIP que protege la experiencia de los fans. Queda estrictamente prohibida la reventa no autorizada o fraudulenta de boletos a precios inflados o a través de canales secundarios externos. Reservent se reserva el derecho de invalidar, cancelar y dar de baja de forma inmediata y sin derecho a reembolso cualquier ticket que sea detectado en mercados secundarios de reventa especulativa.</p>
            </div>

            <div class="legal-section">
                <h3 class="legal-section-title"><span class="section-num">4</span> Validación QR Única y Acceso</h3>
                <p>Cada entrada posee un código QR y código de barras bidimensional encriptado de un único uso. El acceso al recinto del evento estará sujeto a la validación digital holográfica en tiempo real efectuada en los terminales del evento. El primer escaneo del código QR otorgará el acceso al portador; cualquier intento posterior de escaneo del mismo código o de copias duplicadas será detectado como fraude e impedirá el acceso.</p>
            </div>


        </div>
    `,
    privacy: `
        <div class="legal-header">
            <div class="legal-header-icon privacy-color">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
            </div>
            <div>
                <h2 class="legal-title">Política de Privacidad</h2>
                <p class="legal-date">Última actualización: 23 de mayo, 2026</p>
            </div>
        </div>
        <div class="legal-scroll-area">
            <p class="legal-intro">En Reservent, tu privacidad es nuestra prioridad número uno. Esta Política de Privacidad describe cómo recopilamos, utilizamos, almacenamos y protegemos tu información personal cuando interactúas con nuestra plataforma web.</p>
            
            <div class="legal-card-highlight">
                <div class="legal-card-icon">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                </div>
                <div class="legal-card-text">
                    <strong>Garantía de Seguridad Reservent</strong>
                    <span>Tus datos están protegidos con cifrado SSL de grado bancario y validación segura contra accesos no autorizados.</span>
                </div>
            </div>

            <div class="legal-section">
                <h3 class="legal-section-title">Protección de Datos Personales</h3>
                <p>Recopilamos información estrictamente necesaria para gestionar tus compras, reservas y acceso VIP. Esto incluye tu nombre completo, dirección de correo electrónico y detalles transaccionales de compra. Toda información financiera de pago es procesada de forma segura por pasarelas certificadas PCI-DSS sin ser almacenada en nuestros servidores.</p>
            </div>

            <div class="legal-section">
                <h3 class="legal-section-title">Uso Seguro de la Información</h3>
                <p>Tu información personal se utiliza exclusivamente para: procesar tus boletos de acceso, enviarte confirmaciones de compra, notificarte actualizaciones críticas sobre el estado de tus reservas y validar tus entradas mediante nuestra tecnología QR de seguridad.</p>
            </div>

            <div class="legal-section">
                <h3 class="legal-section-title">Compartición Limitada</h3>
                <p>Bajo ninguna circunstancia vendemos, alquilamos ni comercializamos tus datos con terceros. La información del ticket (nombre e iniciales) solo se comparte de forma segura con el personal de acceso del evento específico en los terminales de escaneo al momento del ingreso.</p>
            </div>

            <div class="legal-section">
                <h3 class="legal-section-title">Cookies y Preferencias</h3>
                <p>Utilizamos cookies técnicas y analíticas esenciales para mantener tu sesión activa, recordar tus preferencias de tema visual (claro u oscuro) y optimizar el rendimiento de navegación de la Single-Page App en tus dispositivos móviles o de escritorio.</p>
            </div>
        </div>
    `,
    refunds: `
        <div class="legal-header">
            <div class="legal-header-icon refunds-color">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>
            </div>
            <div>
                <h2 class="legal-title">Política de Reembolsos</h2>
                <p class="legal-date">Última actualización: 23 de mayo, 2026</p>
            </div>
        </div>
        <div class="legal-scroll-area">
            <p class="legal-intro">Deseamos brindarte la mayor claridad sobre nuestra política comercial. A continuación se detallan los lineamientos oficiales para devoluciones y reembolsos de entradas adquiridas en Reservent.</p>
            
            <div class="legal-badge-highlight">
                <span class="warning-icon">⚠️</span>
                <span class="warning-text">Atención: Los cargos administrativos por servicio financiero de la pasarela pueden no ser reembolsables.</span>
            </div>

            <div class="legal-section">
                <h3 class="legal-section-title">Políticas Generales de Devolución</h3>
                <p>Las decisiones sobre devoluciones y reembolsos de dinero están directamente sujetas a las directrices comerciales del organizador o promotor oficial del evento correspondiente. Reservent actúa como un intermediario tecnológico seguro para la distribución y validación de los tickets.</p>
            </div>

            <div class="legal-section">
                <h3 class="legal-section-title">Eventos Cancelados o Postergados</h3>
                <p>En caso de cancelación definitiva de un evento por parte del organizador, se aplicará de forma automática el proceso de reembolso del valor nominal de la entrada a todos los compradores. Si el evento es postergado, tus boletos digitales seguirán siendo 100% válidos para la nueva fecha programada; si no puedes asistir, se habilitará un periodo para solicitar el reembolso.</p>
            </div>

            <div class="legal-section">
                <h3 class="legal-section-title">Entradas No Reembolsables</h3>
                <p>Bajo ningún concepto se emitirán reembolsos de dinero para tickets que ya hayan sido validados en los terminales de acceso del evento, boletos que correspondan a eventos ya celebrados o reservas VIP cuyo plazo máximo de cancelación (especificado en cada evento) haya expirado.</p>
            </div>

            <div class="legal-section">
                <h3 class="legal-section-title">Plazos Estimados de Reacreditación</h3>
                <p>Una vez aprobado y procesado el reembolso por parte del equipo de Reservent, el monto devuelto se verá reflejado en tu cuenta bancaria o tarjeta de crédito de origen en un plazo de **5 a 10 días hábiles**, dependiendo exclusivamente del ciclo de facturación y procesamiento de tu entidad financiera.</p>
            </div>
        </div>
    `,
    data: `
        <div class="legal-header">
            <div class="legal-header-icon data-color">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg>
            </div>
            <div>
                <h2 class="legal-title">Protección de Datos y Habeas Data</h2>
                <p class="legal-date">Última actualización: 23 de mayo, 2026</p>
            </div>
        </div>
        <div class="legal-scroll-area">
            <p class="legal-intro">En cumplimiento con las normativas internacionales de protección de datos (incluyendo el estándar europeo GDPR y normativas de Habeas Data), Reservent implementa controles avanzados para proteger tu información contra cualquier acceso no autorizado.</p>
            
            <!-- Visual Indicators / Metrics Grid -->
            <div class="legal-metrics-grid">
                <!-- Metrica 1 -->
                <div class="metric-card">
                    <div class="metric-circle">
                        <svg viewBox="0 0 36 36" class="circular-chart green-chart">
                            <path class="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                            <path class="circle" stroke-dasharray="100, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        </svg>
                        <span class="metric-percentage">100%</span>
                    </div>
                    <span class="metric-name">SSL SECURE</span>
                </div>
                <!-- Metrica 2 -->
                <div class="metric-card">
                    <div class="metric-circle">
                        <svg viewBox="0 0 36 36" class="circular-chart purple-chart">
                            <path class="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                            <path class="circle" stroke-dasharray="100, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        </svg>
                        <span class="metric-percentage">AES-256</span>
                    </div>
                    <span class="metric-name">AES ENCRYPTION</span>
                </div>
                <!-- Metrica 3 -->
                <div class="metric-card">
                    <div class="metric-circle">
                        <svg viewBox="0 0 36 36" class="circular-chart blue-chart">
                            <path class="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                            <path class="circle" stroke-dasharray="100, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        </svg>
                        <span class="metric-percentage">24/7</span>
                    </div>
                    <span class="metric-name">MONITOREO ACTIVO</span>
                </div>
            </div>

            <div class="legal-section">
                <h3 class="legal-section-title">Derechos de Acceso, Rectificación y Supresión</h3>
                <p>Como titular de tus datos personales, tienes derecho a consultar, actualizar, corregir o solicitar la supresión completa de tu información de nuestros sistemas en cualquier momento. Para ejercer estos derechos, puedes enviar una solicitud directa a nuestro Centro de Soporte.</p>
            </div>

            <div class="legal-section">
                <h3 class="legal-section-title">Encriptación Avanzada de Datos</h3>
                <p>Todos los datos almacenados en nuestras bases de datos son encriptados utilizando el estándar militar AES de 256 bits. Además, cualquier transmisión de datos entre tu navegador y nuestra API se realiza cifrada bajo protocolos criptográficos modernos TLS 1.3 de extremo a extremo.</p>
            </div>

            <div class="legal-section">
                <h3 class="legal-section-title">Protección contra Accesos No Autorizados</h3>
                <p>Monitoreamos y registramos activamente todas las solicitudes de API. Contamos con sistemas de defensa activa perimetral (WAF) que bloquean de forma automatizada cualquier solicitud inusual, intentos de inyección de código, escaneos de puertos o denegación de servicios (DDoS).</p>
            </div>
        </div>
    `,
    qr: `
        <div class="legal-header">
            <div class="legal-header-icon qr-color">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><rect x="7" y="7" width="3" height="3"></rect><rect x="14" y="7" width="3" height="3"></rect><rect x="7" y="14" width="3" height="3"></rect><rect x="14" y="14" width="3" height="3"></rect></svg>
            </div>
            <div>
                <h2 class="legal-title">Seguridad y Validación QR</h2>
                <p class="legal-date">Última actualización: 23 de mayo, 2026</p>
            </div>
        </div>
        <div class="legal-scroll-area">
            <p class="legal-intro">En Reservent, tu seguridad es nuestra prioridad. Cada boleto digital emitido en la plataforma posee un sistema dinámico e inteligente de encriptación bidimensional de alta seguridad.</p>
            
            <!-- Live QR Validation Visual Mockup -->
            <div class="legal-qr-mockup-wrapper">
                <div class="legal-qr-card">
                    <!-- Holographic Glow Backgrounds -->
                    <div class="qr-card-glow bg-purple"></div>
                    <div class="qr-card-glow bg-blue"></div>
                    
                    <!-- QR Box -->
                    <div class="qr-image-container">
                        <svg viewBox="0 0 100 100" class="qr-vector-svg">
                            <!-- Outer Corners -->
                            <rect x="10" y="10" width="25" height="25" fill="none" stroke="currentColor" stroke-width="6" rx="2"/>
                            <rect x="15" y="15" width="15" height="15" fill="currentColor"/>
                            
                            <rect x="65" y="10" width="25" height="25" fill="none" stroke="currentColor" stroke-width="6" rx="2"/>
                            <rect x="70" y="15" width="15" height="15" fill="currentColor"/>
                            
                            <rect x="10" y="65" width="25" height="25" fill="none" stroke="currentColor" stroke-width="6" rx="2"/>
                            <rect x="15" y="70" width="15" height="15" fill="currentColor"/>
                            
                            <!-- Matrix blocks inside -->
                            <rect x="42" y="12" width="6" height="6" fill="currentColor"/>
                            <rect x="52" y="12" width="6" height="6" fill="currentColor"/>
                            <rect x="42" y="24" width="12" height="6" fill="currentColor"/>
                            <rect x="12" y="42" width="6" height="6" fill="currentColor"/>
                            <rect x="24" y="42" width="6" height="12" fill="currentColor"/>
                            
                            <rect x="42" y="42" width="18" height="18" fill="none" stroke="currentColor" stroke-width="5" rx="1"/>
                            <rect x="48" y="48" width="6" height="6" fill="currentColor"/>
                            
                            <rect x="72" y="42" width="12" height="6" fill="currentColor"/>
                            <rect x="80" y="52" width="6" height="6" fill="currentColor"/>
                            
                            <rect x="65" y="72" width="6" height="18" fill="currentColor"/>
                            <rect x="77" y="68" width="12" height="6" fill="currentColor"/>
                            <rect x="77" y="80" width="6" height="6" fill="currentColor"/>
                            
                            <rect x="42" y="68" width="12" height="6" fill="currentColor"/>
                            <rect x="52" y="80" width="6" height="10" fill="currentColor"/>
                        </svg>
                        <div class="qr-scanner-line"></div>
                    </div>
                    
                    <div class="qr-card-info">
                        <div class="qr-status-badge">
                            <span class="qr-status-dot"></span>
                            <span class="qr-status-text">VALIDADO</span>
                        </div>
                        <span class="qr-serial">SERIAL SECURE: #RV-E59B-4D2A</span>
                    </div>
                </div>
            </div>

            <div class="legal-section">
                <h3 class="legal-section-title">¿Cómo Funciona la Validación QR en Tiempo Real?</h3>
                <p>Nuestra plataforma genera un token criptográfico único en cada compra que se encapsula en tu código QR digital. Al llegar al acceso del evento, los terminales de validación de Reservent realizan una verificación criptográfica en tiempo real a través de nuestra API local ultrarrápida, resolviendo la validez del ticket en **menos de 50 milisegundos**.</p>
            </div>

            <div class="legal-section">
                <h3 class="legal-section-title">Seguridad Absoluta Contra Duplicados</h3>
                <p>Cuando un ticket digital de Reservent es escaneado e ingresado al evento, su ID transaccional queda marcado de forma permanente como **"Validado"** en nuestro servidor distribuido. Cualquier intento de usar un duplicado o una copia del mismo código QR resultará en una alerta inmediata en las pantallas del staff, impidiendo su ingreso.</p>
            </div>
        </div>
    `
};

window.showLegalModal = function(topic) {
    const modal = document.getElementById('legalModal');
    const modalBody = document.getElementById('legalModalBody');
    if (!modal || !modalBody) return;
    
    const content = LEGAL_CONTENT[topic];
    if (!content) return;
    
    modalBody.innerHTML = content;
    modal.classList.remove('hidden');
    
    // Prevent body background scrolling
    document.body.style.overflow = 'hidden';
    
    // Force reflow and add class for transitions
    void modal.offsetWidth;
    modal.classList.add('show');
};

window.closeLegalModal = function() {
    const modal = document.getElementById('legalModal');
    if (!modal) return;
    
    modal.classList.remove('show');
    
    // Restore body scrolling
    document.body.style.overflow = '';
    
    // Wait for transition duration (matching CSS transition length) before hiding completely
    setTimeout(() => {
        if (!modal.classList.contains('show')) {
            modal.classList.add('hidden');
        }
    }, 450);
};

// Keyboard listener for closing the modal (Esc key)
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modal = document.getElementById('legalModal');
        if (modal && modal.classList.contains('show')) {
            window.closeLegalModal();
        }
    }
});

// Click outside modal content container closes it
document.addEventListener('click', (e) => {
    const modal = document.getElementById('legalModal');
    if (modal && modal.classList.contains('show')) {
        const container = modal.querySelector('.legal-modal-container');
        if (container && !container.contains(e.target) && !e.target.closest('.footer-link-item') && !e.target.closest('.footer-bottom-link')) {
            window.closeLegalModal();
        }
    }
});

// ============================================================
// REAL-TIME EVENT EXPIRATION & ADVANCED TICKET FILTERS SYSTEM
// ============================================================

let activeTicketFilter = 'upcoming';

// Initialize advanced ticket filters and listeners
function initializeTicketFilters() {
    const ticketSearch = document.getElementById('ticketSearchInput');
    const ticketDate = document.getElementById('ticketDateFilter');
    const ticketOrder = document.getElementById('ticketOrderFilter');
    const pills = document.querySelectorAll('.filter-pill');
    
    let ticketSearchDebounce;
    if (ticketSearch) {
        ticketSearch.addEventListener('input', () => {
            clearTimeout(ticketSearchDebounce);
            ticketSearchDebounce = setTimeout(applyTicketFiltersAndRender, 300);
        });
    }
    
    if (ticketDate) ticketDate.addEventListener('change', applyTicketFiltersAndRender);
    if (ticketOrder) ticketOrder.addEventListener('change', applyTicketFiltersAndRender);
    
    pills.forEach(pill => {
        pill.addEventListener('click', () => {
            pills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            activeTicketFilter = pill.getAttribute('data-filter');
            applyTicketFiltersAndRender();
        });
    });
}

// Calculate dynamic status badge info for tickets
function getTicketStatusBadgeInfo(ticket) {
    const now = new Date();
    const startDt = ticket.event && ticket.event.start_datetime ? new Date(ticket.event.start_datetime) : null;
    const endDt = ticket.event && ticket.event.end_datetime ? new Date(ticket.event.end_datetime) : startDt;
    const isExpired = endDt && now > endDt;
    const isCancelled = ticket.status === 'cancelled' || (ticket.event && (ticket.event.status === 'cancelled' || ticket.event.status === 'cancelado'));
    
    if (isCancelled) {
        return {
            statusClass: 'ticket-status-cancelled',
            textLabel: 'Evento cancelado',
            statusLabel: `
                <span style="display: inline-flex; align-items: center; gap: 4px;">
                     <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="feather-x-circle" style="vertical-align: middle;"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
                     Evento cancelado
                </span>
            `
        };
    } else if (ticket.status === 'used') {
        return {
            statusClass: 'ticket-status-used',
            textLabel: 'Utilizado',
            statusLabel: `
                <span style="display: inline-flex; align-items: center; gap: 4px;">
                     <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="feather-lock" style="vertical-align: middle;"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                     Utilizado
                </span>
            `
        };
    } else if (isExpired) {
        return {
            statusClass: 'ticket-status-finished',
            textLabel: 'Finalizado',
            statusLabel: `
                <span style="display: inline-flex; align-items: center; gap: 4px;">
                     <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="feather-check-circle" style="vertical-align: middle;"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                     Finalizado
                </span>
            `
        };
    } else {
        return {
            statusClass: 'ticket-status-active',
            textLabel: 'Activo',
            statusLabel: `
                <span style="display: inline-flex; align-items: center; gap: 4px;">
                     <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="feather-check-circle" style="vertical-align: middle;"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                     Activo
                </span>
            `
        };
    }
}

// Dynamically filter and render cached tickets
function applyTicketFiltersAndRender() {
    if (!allMyTickets) return;
    
    const now = new Date();
    
    // Get filter element values
    const searchVal = document.getElementById('ticketSearchInput') ? document.getElementById('ticketSearchInput').value.trim().toLowerCase() : '';
    const dateVal = document.getElementById('ticketDateFilter') ? document.getElementById('ticketDateFilter').value : '';
    const orderVal = document.getElementById('ticketOrderFilter') ? document.getElementById('ticketOrderFilter').value : 'recent';
    
    let filtered = [...allMyTickets];
    
    // 1. Apply Search by Event Name
    if (searchVal) {
        filtered = filtered.filter(ticket => {
            const evName = ticket.event ? ticket.event.name.toLowerCase() : 'entrada reservent';
            return evName.includes(searchVal);
        });
    }
    
    // 2. Apply Unified Date Filter (📅 Rango de Fechas)
    if (dateVal !== '') {
        const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        const ninetyDaysAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
        const oneEightyDaysAgo = new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000);
        
        filtered = filtered.filter(ticket => {
            if (!ticket.event || !ticket.event.start_datetime) return false;
            const startDt = new Date(ticket.event.start_datetime);
            
            switch (dateVal) {
                case '30days':
                    return startDt >= thirtyDaysAgo && startDt <= now;
                case '3months':
                    return startDt >= ninetyDaysAgo && startDt <= now;
                case '6months':
                    return startDt >= oneEightyDaysAgo && startDt <= now;
                case 'this-year':
                    return startDt.getFullYear() === now.getFullYear();
                default:
                    return true;
            }
        });
    }
    
    // 3. Apply Optimized Primary Filter Pill
    filtered = filtered.filter(ticket => {
        const startDt = ticket.event && ticket.event.start_datetime ? new Date(ticket.event.start_datetime) : null;
        const endDt = ticket.event && ticket.event.end_datetime ? new Date(ticket.event.end_datetime) : startDt;
        const isExpired = endDt && now > endDt;
        const isCancelled = ticket.status === 'cancelled' || (ticket.event && (ticket.event.status === 'cancelled' || ticket.event.status === 'cancelado'));
        
        switch (activeTicketFilter) {
            case 'upcoming':
                // 🎟️ Próximos: eventos que aún no ocurren
                return startDt && startDt > now && !isCancelled;
            case 'available':
                // ✅ Disponibles: tickets válidos, eventos activos, acceso permitido, aún utilizables
                return ticket.status === 'active' && !isExpired && !isCancelled;
            case 'finished':
                // ✔️ Finalizados: eventos cuya fecha/hora ya pasó
                return isExpired && !isCancelled;
            case 'cancelled':
                // ❌ Cancelados: eventos cancelados oficialmente
                return isCancelled;
            case 'history':
                // 📚 Historial: todos los tickets anteriores (usados, expirados, finalizados, cancelados)
                return true;
            default:
                return true;
        }
    });
    
    // 4. Apply Advanced Ordering Logic
    filtered.sort((a, b) => {
        const dateA = a.event && a.event.start_datetime ? new Date(a.event.start_datetime) : new Date(a.generated_at);
        const dateB = b.event && b.event.start_datetime ? new Date(b.event.start_datetime) : new Date(b.generated_at);
        
        if (orderVal === 'oldest') {
            return dateA - dateB; // Más antiguos primero
        } else if (orderVal === 'upcoming-first') {
            // Próximos primero: eventos futuros ordenados cronológicamente (soonest first),
            // seguidos de eventos pasados ordenados por más recientes primero
            const isFutureA = dateA > now;
            const isFutureB = dateB > now;
            
            if (isFutureA && !isFutureB) return -1;
            if (!isFutureA && isFutureB) return 1;
            if (isFutureA && isFutureB) {
                return dateA - dateB; // Soonest first (ascending)
            } else {
                return dateB - dateA; // Most recent past first (descending)
            }
        } else {
            // Default 'recent': Más recientes primero
            return dateB - dateA;
        }
    });
    
    // 5. Render the filtered array!
    renderMyTickets(filtered);
}

// Smooth fade-out and scale-down removal
function smoothRemoveCard(card) {
    if (card.classList.contains('smooth-remove')) return;
    card.classList.add('smooth-remove');
    
    setTimeout(() => {
        const parentContainer = card.parentNode;
        if (card.parentNode) card.remove();
        
        // Verificar si es necesario el estado de vacío
        const remainingCards = parentContainer ? parentContainer.querySelectorAll('.event-card') : [];
        if (remainingCards.length === 0 && eventsGridContainer) {
            eventsGridContainer.innerHTML = `
                <div class="empty-events-msg">
                    <div class="empty-icon">
                        <svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="var(--primary)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="opacity: 0.7; filter: drop-shadow(0 0 8px rgba(139, 92, 246, 0.4)); margin-bottom: 1rem;">
                            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                            <line x1="8" y1="21" x2="16" y2="21"></line>
                            <line x1="12" y1="17" x2="12" y2="21"></line>
                            <path d="M12 7v5l3 2"></path>
                        </svg>
                    </div>
                    <h3>No hay eventos disponibles</h3>
                    <p>Pronto habrá nuevos eventos y servicios exclusivos.</p>
                </div>
            `;
        }
    }, 450); // Ligeramente mayor que la transición CSS de 0.4s
}

// Setup real-time event expiration interval scanner (every 3 seconds)
setInterval(() => {
    const view = document.getElementById('eventsGridView');
    if (!view || view.classList.contains('hidden')) return;

    const cards = document.querySelectorAll('#eventsGridContainer .event-card');
    const now = new Date();
    const isAdmin = currentUser && currentUser.role.toLowerCase() === 'admin';

    cards.forEach(card => {
        if (card.classList.contains('smooth-remove')) return;

        const isOwner = card.querySelector('.admin-actions-container') !== null;
        if (isOwner || isAdmin) return;

        const endStr = card.getAttribute('data-end-datetime');
        if (endStr) {
            const endDt = new Date(endStr);
            if (now > endDt) {
                smoothRemoveCard(card);
            }
        }
    });
}, 3000);

// Setup real-time tickets badge interval scanner (every 3 seconds)
setInterval(() => {
    const view = document.getElementById('myTicketsView');
    if (!view || view.classList.contains('hidden')) return;

    const ticketCards = document.querySelectorAll('#myTicketsGrid .ticket-card-wrapper');
    ticketCards.forEach(card => {
        const ticketId = card.getAttribute('data-ticket-id');
        
        const ticket = allMyTickets.find(t => t.id === parseInt(ticketId, 10));
        if (!ticket) return;

        const badgeInfo = getTicketStatusBadgeInfo(ticket);
        const badgeEl = card.querySelector('.ticket-status-badge');
        
        if (badgeEl && !badgeEl.classList.contains(badgeInfo.statusClass)) {
            badgeEl.classList.add('badge-status-updating');
            
            setTimeout(() => {
                badgeEl.className = `ticket-status-badge ${badgeInfo.statusClass}`;
                badgeEl.innerHTML = badgeInfo.statusLabel;
                card.setAttribute('data-ticket-status', ticket.status);
            }, 300);
            
            setTimeout(() => {
                badgeEl.classList.remove('badge-status-updating');
            }, 900);
        }
    });
}, 3000);

// Call initialization hooks on DOM load
document.addEventListener('DOMContentLoaded', () => {
    initializeTicketFilters();
});

// ============================================================
// Real-Time Notification System (Observer Pattern + WebSockets)
// ============================================================

class NotificationManager {
    constructor() {
        this.socket = null;
        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 5;
        this.reconnectDelay = 2000;
        this.unreadCount = 0;
        this.toastContainer = document.getElementById('toast-container');
        this.bellBadge = document.querySelector('.notification-badge');
        
        // Inicializar conexión (autenticada o invitado para smoothRemoveCard)
        const token = localStorage.getItem('reservent_token');
        this.connect(token || null);
        if (token) {
            this.loadHistory(token);
        }
    }

    smoothRemoveCard(eventId) {
        // Encontrar todas las tarjetas de este evento en el DOM
        const cards = document.querySelectorAll(`.event-card[data-event-id="${eventId}"]`);
        cards.forEach(card => {
            if (typeof smoothRemoveCard === 'function') {
                smoothRemoveCard(card);
            }
        });
    }

    connect(token) {
        if (this.socket && (this.socket.readyState === WebSocket.OPEN || this.socket.readyState === WebSocket.CONNECTING)) {
            return;
        }

        try {
            const wsToken = token || "guest";
            this.socket = new WebSocket(`${WS_URL}?token=${wsToken}`);

            this.socket.onopen = () => {
                console.log("[NotificationManager] Conectado al bus de eventos en tiempo real.");
                this.reconnectAttempts = 0;
            };

            this.socket.onmessage = (event) => {
                try {
                    const data = JSON.parse(event.data);
                    
                    if (data.type === "EVENT_DELETED") {
                        this.smoothRemoveCard(data.event_id);
                        return;
                    }

                    this.handleIncomingNotification(data);
                } catch (e) {
                    console.error("[NotificationManager] Error parseando notificación:", e);
                }
            };

            this.socket.onclose = () => {
                if (this.reconnectAttempts < this.maxReconnectAttempts) {
                    this.reconnectAttempts++;
                    console.log(`[NotificationManager] Reconectando... Intento ${this.reconnectAttempts}`);
                    setTimeout(() => this.connect(token), this.reconnectDelay * this.reconnectAttempts);
                }
            };
        } catch (e) {
            console.error("[NotificationManager] Error inicializando WebSocket:", e);
        }
    }

    disconnect() {
        if (this.socket) {
            this.socket.close();
            this.socket = null;
        }
        this.unreadCount = 0;
        this.updateBadge();
    }

    async loadHistory(token) {
        try {
            const response = await fetch(`${NOTIFICATIONS_API_URL}?token=${token}`);
            const result = await response.json();
            if (result.status === 'success') {
                this.unreadCount = result.data.unread_count;
                this.updateBadge();
                this.renderDropdown(result.data.notifications);
            }
        } catch (e) {
            console.error("[NotificationManager] Error cargando historial:", e);
        }
    }

    handleIncomingNotification(payload) {
        const token = localStorage.getItem('reservent_token');
        if (!token || !currentUser) return;

        // Incrementar badge
        this.unreadCount++;
        this.updateBadge();

        // Mostrar Toast interactivo
        this.showToast(payload);
        
        // Recargar dropdown localmente si está abierto o en bg
        if (token) this.loadHistory(token);
    }

    updateBadge() {
        if (!this.bellBadge) {
            this.bellBadge = document.querySelector('.notification-badge');
        }
        if (this.bellBadge) {
            if (this.unreadCount > 0) {
                this.bellBadge.textContent = this.unreadCount > 9 ? '9+' : this.unreadCount;
                this.bellBadge.classList.remove('hidden');
                this.bellBadge.style.setProperty('display', 'inline-flex', 'important');
                // Microanimación de pulso
                this.bellBadge.style.animation = 'none';
                this.bellBadge.offsetHeight; /* trigger reflow */
                this.bellBadge.style.animation = 'pulse 1.5s infinite';
            } else {
                this.bellBadge.classList.add('hidden');
                this.bellBadge.style.setProperty('display', 'none', 'important');
                this.bellBadge.style.animation = 'none';
            }
        }
    }

    getIconForType(type) {
        switch(type) {
            case 'ticket':
                return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 0 1 0 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 0 1 0-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375Z" /></svg>`;
            case 'security':
                return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>`;
            case 'event':
                return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" /></svg>`;
            default:
                return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.84 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" /></svg>`;
        }
    }

    showToast(payload) {
        if (!this.toastContainer) return;

        const toast = document.createElement('div');
        toast.className = `toast-notification toast-type-${payload.type}`;
        
        toast.innerHTML = `
            <div class="toast-icon">
                ${this.getIconForType(payload.type)}
            </div>
            <div class="toast-content">
                <h4 class="toast-title">${payload.title}</h4>
                <p class="toast-message">${payload.message}</p>
            </div>
            <button class="toast-close" aria-label="Cerrar">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width: 16px; height: 16px;">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
            </button>
        `;

        this.toastContainer.appendChild(toast);

        // Animar entrada
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                toast.classList.add('show');
            });
        });

        // Evento cerrar
        toast.querySelector('.toast-close').addEventListener('click', () => {
            this.closeToast(toast);
        });

        // Auto cerrar a los 5 segundos
        setTimeout(() => {
            this.closeToast(toast);
        }, 5000);
    }

    closeToast(toast) {
        if (toast.classList.contains('show')) {
            toast.classList.remove('show');
            setTimeout(() => {
                if (toast.parentNode) toast.parentNode.removeChild(toast);
            }, 400); // Wait for transition
        }
    }

    renderDropdown(notifications) {
        const container = document.getElementById('notificationsContainer');
        if (!container) return;

        if (notifications.length === 0) {
            container.innerHTML = `
                <div class="empty-state" style="padding: 2rem; text-align: center;">
                    <p style="color: var(--text-muted); font-size: 0.9rem;">No tienes notificaciones recientes.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = notifications.map(n => `
            <div class="notification-item ${n.status === 'read' ? 'read' : 'unread'}" data-id="${n.id}">
                <div class="notification-item-icon" style="background: ${n.type === 'ticket' ? 'var(--primary)' : n.type === 'security' ? '#ef4444' : '#3b82f6'}; color: white; width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                    ${this.getIconForType(n.type)}
                </div>
                <div class="notification-item-content">
                    <div class="notification-item-title" style="font-weight: ${n.status === 'read' ? '500' : '700'}; color: var(--text-main); font-size: 0.9rem; margin-bottom: 2px;">${n.title}</div>
                    <div class="notification-item-message" style="color: var(--text-muted); font-size: 0.8rem; line-height: 1.3; margin-bottom: 4px;">${n.message}</div>
                    <div class="notification-item-time" style="color: var(--text-muted); font-size: 0.7rem;">${new Date(n.created_at).toLocaleDateString()}</div>
                </div>
                ${n.status !== 'read' ? '<div class="notification-unread-dot" style="width: 8px; height: 8px; background: var(--primary); border-radius: 50%; flex-shrink: 0;"></div>' : ''}
            </div>
        `).join('');
    }
}

// Instancia global
window.notificationManager = new NotificationManager();

// Interceptar login/logout para conectar/desconectar
const originalLogin = window.login; // si existiera
const btnLogout = document.getElementById('btnLogout');
if (btnLogout) {
    btnLogout.addEventListener('click', () => {
        window.notificationManager.disconnect();
    });
}

// UI Event Listeners para el dropdown
// Variables are globally defined above: btnNotifications, notificationDropdown, btnMarkAllRead, btnClearAllNotifs


if (btnMarkAllRead) {
    btnMarkAllRead.addEventListener('click', async (e) => {
        e.stopPropagation();
        const token = localStorage.getItem('reservent_token');
        if (!token) return;

        // Apply a premium fade-out and lock animation to the unread dots and backgrounds
        const unreadDots = document.querySelectorAll('.notification-unread-dot');
        const unreadItems = document.querySelectorAll('.notification-item.unread');
        
        if (unreadDots.length > 0 || unreadItems.length > 0) {
            unreadDots.forEach(dot => {
                dot.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
                dot.style.opacity = '0';
                dot.style.transform = 'scale(0)';
            });
            
            unreadItems.forEach(item => {
                item.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
                item.style.background = 'transparent';
                const title = item.querySelector('.notification-item-title');
                if (title) {
                    title.style.transition = 'font-weight 0.3s ease';
                    title.style.fontWeight = '500';
                }
            });
            
            // Allow transitions to briefly show before updating
            await new Promise(resolve => setTimeout(resolve, 300));
        }

        try {
            const response = await fetch(`${NOTIFICATIONS_API_URL}/mark_all_read`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const result = await response.json();
            if (result.status === 'success') {
                window.notificationManager.unreadCount = 0;
                window.notificationManager.updateBadge();
                window.notificationManager.loadHistory(token);
            }
        } catch (error) {
            console.error('Error al marcar todas como leídas:', error);
        }
    });
}

if (btnClearAllNotifs) {
    btnClearAllNotifs.addEventListener('click', async (e) => {
        e.stopPropagation();
        const token = localStorage.getItem('reservent_token');
        if (!token) return;

        // Apply a high-end cascading swipe-out animation to all notification items
        const items = document.querySelectorAll('.notification-item');
        if (items.length > 0) {
            items.forEach((item, index) => {
                item.style.transition = 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)';
                item.style.transitionDelay = `${index * 0.05}s`;
                item.style.opacity = '0';
                item.style.transform = 'translateX(24px)';
            });
            // Wait for cascade animation to complete
            await new Promise(resolve => setTimeout(resolve, items.length * 50 + 350));
        }

        try {
            const response = await fetch(`${NOTIFICATIONS_API_URL}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const result = await response.json();
            if (result.status === 'success') {
                window.notificationManager.unreadCount = 0;
                window.notificationManager.updateBadge();
                window.notificationManager.loadHistory(token);
            }
        } catch (error) {
            console.error('Error al limpiar notificaciones:', error);
        }
    });
}

// ============================================================
// My Events View: Dedicated Creator Experience
// ============================================================
let myEventsSearchDebounce;

if (myEventSearchInput) {
    myEventSearchInput.addEventListener('input', () => {
        clearTimeout(myEventsSearchDebounce);
        myEventsSearchDebounce = setTimeout(fetchAndRenderMyEvents, 400);
    });
}
if (myEventModalityFilter) myEventModalityFilter.addEventListener('change', fetchAndRenderMyEvents);
if (myEventTypeFilter) myEventTypeFilter.addEventListener('change', fetchAndRenderMyEvents);

async function loadMyEventsView() {
    switchView('myEventsView');
    await fetchAndRenderMyEvents();
}

async function fetchAndRenderMyEvents() {
    if (!currentUser) return;
    const search = myEventSearchInput ? myEventSearchInput.value.trim() : '';
    const modality = myEventModalityFilter ? myEventModalityFilter.value : '';
    const type = myEventTypeFilter ? myEventTypeFilter.value : '';

    let url = `${BASE_API_URL}/events?include_expired=true&created_by=${currentUser.id}&`;
    if (search) url += `search=${encodeURIComponent(search)}&`;
    if (modality) url += `modality=${encodeURIComponent(modality)}&`;
    if (type) url += `event_type=${encodeURIComponent(type)}&`;

    if (myEventsGridContainer) {
        myEventsGridContainer.innerHTML = '<div class="spinner"></div><p>Cargando mis eventos...</p>';
    }

    try {
        const response = await fetch(url, { cache: 'no-store' });
        if (!response.ok) throw new Error('Error al cargar mis eventos');
        const events = await response.json();
        renderMyEventCards(events);
    } catch (error) {
        if (myEventsGridContainer) {
            myEventsGridContainer.innerHTML = `
                <div class="empty-events-msg">
                    <div class="empty-icon">📡</div>
                    <h3>No se pudo cargar tus eventos</h3>
                    <p>Verifica que el servidor esté en ejecución</p>
                    <button class="btn-outline" onclick="fetchAndRenderMyEvents()" style="margin-top:1rem">Reintentar</button>
                </div>
            `;
        }
    }
}

function renderMyEventsSkeletonCards(count) {
    if (!myEventsGridContainer) return;
    const markup = Array.from({ length: count }, () => `
        <div class="event-card skeleton-card">
            <div class="skeleton-img"></div>
            <div class="skeleton-content">
                <div class="skeleton-line skeleton-title"></div>
                <div class="skeleton-line skeleton-sub"></div>
                <div class="skeleton-line skeleton-sub short"></div>
            </div>
        </div>
    `).join('');

    requestAnimationFrame(() => {
        if (myEventsGridContainer) myEventsGridContainer.innerHTML = markup;
    });
}

function renderMyEventCards(events) {
    if (!myEventsGridContainer) return;
    if (!events || events.length === 0) {
        requestAnimationFrame(() => {
            myEventsGridContainer.innerHTML = `
                <div class="empty-events-msg">
                    <div class="empty-icon">
                        <svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="var(--primary)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="opacity: 0.7; filter: drop-shadow(0 0 8px rgba(139, 92, 246, 0.4)); margin-bottom: 1rem;">
                            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                            <line x1="8" y1="21" x2="16" y2="21"></line>
                            <line x1="12" y1="17" x2="12" y2="21"></line>
                            <path d="M12 7v5l3 2"></path>
                        </svg>
                    </div>
                    <h3>No tienes eventos registrados</h3>
                    <p>Crea tu primer evento o servicio para comenzar a vender.</p>
                </div>
            `;
        });
        return;
    }

    const markup = events.map((ev, index) => {
        const statusInfo = getEventStatusInfo(ev);
        const startDate = new Date(ev.start_datetime);
        const dateStr = startDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
        const timeStr = startDate.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', hour12: false });
        const modalityLabel = { presencial: 'Presencial', virtual: 'Virtual', hibrido: 'Híbrido' }[ev.modality] || capitalize(ev.modality);
        const typeLabel = { event: 'Evento', service: 'Servicio' }[ev.event_type] || capitalize(ev.event_type);
        const modalityIconSvg = ev.modality === 'virtual' 
            ? `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather-monitor"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>` 
            : ev.modality === 'hibrido' 
            ? `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather-shuffle"><polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line><polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="20" y2="20"></line><line x1="4" y1="4" x2="9" y2="9"></line></svg>` 
            : `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather-map-pin"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`;

        const parsed = parseDescription(ev.description || '');
        const descriptionText = parsed.description;
        const bannerUrl = parsed.banner;
        const price = parsed.price;

        const subtitleText = (price !== null && !isNaN(price) && price > 0) ? '✦ VIP ACCESS' : '✦ Exclusive Event';
        const formatPrice = (price) => {
            if (price === null || isNaN(price) || price <= 0) return 'Gratis';
            return `$${Math.round(price).toLocaleString('es-CO')} COP`;
        };
        const availabilityText = ev.available_capacity > 0 
            ? `● ${ev.available_capacity} tickets available`
            : `● Sold out`;

        return `
        <div class="event-card stagger-item" data-event-id="${ev.id}" data-end-datetime="${ev.end_datetime || ev.start_datetime}" style="animation-delay: ${index * 0.07}s">
            ${bannerUrl 
                ? `<div class="event-card-banner">
                     <img loading="lazy" decoding="async" src="${escapeHtml(bannerUrl)}" alt="${escapeHtml(ev.name)}">
                     <div class="event-card-banner-overlay"></div>
                   </div>` 
                : `<div class="event-card-banner default-banner">
                     <div class="event-card-banner-overlay"></div>
                     <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="var(--primary)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="opacity: 0.65; filter: drop-shadow(0 4px 12px rgba(139, 92, 246, 0.25));"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"></path><line x1="13" y1="5" x2="13" y2="19"></line></svg>
                   </div>`
            }
            <div class="event-card-header ${statusInfo.headerClass}">
                <div class="event-type-badge">${typeLabel}</div>
                <div class="event-status-badge ${statusInfo.badgeClass}">${statusInfo.label}</div>
            </div>
            <div class="event-card-body">
                <span class="event-experience-label">${typeLabel} Experience</span>
                <h3 class="event-card-title">${escapeHtml(ev.name)}</h3>
                <span class="event-card-subtitle">${subtitleText}</span>
                <p class="event-card-desc">${escapeHtml(descriptionText || '')}</p>
                <div class="event-meta-list">
                    <div class="event-meta-item">
                        <span class="meta-icon">
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather-calendar"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                        </span>
                        <span>${dateStr} · ${timeStr}</span>
                    </div>
                    <div class="event-meta-item">
                        <span class="meta-icon">${modalityIconSvg}</span>
                        <span>${modalityLabel} · ${escapeHtml(ev.location || '')}</span>
                    </div>
                </div>
                
                <div class="event-starting-price">
                    <span class="starting-label">${price !== null && !isNaN(price) && price > 0 ? 'Starting at' : 'Admission'}</span>
                    <span class="starting-amount">${formatPrice(price)}</span>
                </div>
                
                <div class="event-availability-status ${ev.available_capacity === 0 ? 'sold-out' : ''}">
                    <span class="status-indicator-dot"></span>
                    <span class="status-indicator-text">${availabilityText}</span>
                </div>
            </div>
            <div class="event-card-footer" style="flex-direction: column; align-items: stretch; gap: 0.5rem; display: flex; padding-top: 1rem; border-top: 1px solid rgba(255,255,255,0.06);">
                <div class="admin-actions-container">
                    <button class="btn-primary btn-admin" onclick="openEventAdminDashboard(${ev.id})" title="Administrar evento">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:flex; flex-shrink:0;"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line></svg>
                        <span>Administrar</span>
                    </button>
                    <button class="btn-outline btn-edit-event" onclick="openEventForm(${ev.id}, 'myEventsView')" title="Editar evento">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:flex; flex-shrink:0;"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg> 
                        <span>Editar</span>
                    </button>
                    ${ev.status !== 'cancelled' && ev.status !== 'cancelado' ? `
                    <button class="btn-cancel-event" onclick="cancelEvent(${ev.id})" title="Cancelar evento">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:flex; flex-shrink:0;"><circle cx="12" cy="12" r="10"></circle><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line></svg> 
                        <span>Cancelar</span>
                    </button>` : ''}
                </div>
            </div>
        </div>
        `;
    }).join('');

    requestAnimationFrame(() => {
        if (myEventsGridContainer) {
            myEventsGridContainer.innerHTML = markup;
        }
    });
}

// Global exposure
window.loadMyEventsView = loadMyEventsView;
window.fetchAndRenderMyEvents = fetchAndRenderMyEvents;
window.updateCreatorNavVisibility = updateCreatorNavVisibility;

// High-performance CPU & Battery saver: pause infinite background bubbles when tab is in background
document.addEventListener('visibilitychange', () => {
    const bubbles = document.querySelectorAll('.glowing-bg-circle');
    const playState = document.hidden ? 'paused' : 'running';
    bubbles.forEach(bubble => {
        bubble.style.animationPlayState = playState;
    });
});

