// CitySync AI Nagpur - Multilingual Translation Engine & i18n Data
// Supported Languages: 'en' (English), 'hi' (Hindi - हिन्दी), 'mr' (Marathi - मराठी), 'hi-en' (Hinglish)

export const LANGUAGES = [
  { code: "en", name: "English", label: "English" },
  { code: "hi", name: "हिन्दी", label: "Hindi" },
  { code: "mr", name: "मराठी", label: "Marathi" },
  { code: "hi-en", name: "Hinglish", label: "Hinglish (Casual)" },
];

export const TRANSLATIONS = {
  en: {
    brand_sub: "Nagpur Municipal Corporation",
    nav_nmc_admin: "NMC Central Admin",
    nav_dept_dashboard: "Department Dashboard",
    nav_public_portal: "Public Citizen Portal",
    nav_city_map: "Interactive City Map",
    nav_all_projects: "All Projects Registry",
    nav_whatif: "What-If Simulator",
    nav_helplines: "Emergency Helplines",

    login_button: "Log In",
    signup_button: "Sign Up",
    logout_button: "Log Out",
    guest_user: "Public Guest",
    role_nmc_admin: "NMC Main Admin",
    role_department: "Dept Officer",
    role_public: "Citizen / Public",

    dept_water: "Water Supply Department",
    dept_electricity: "Electricity & Streetlights",
    dept_road: "Roads & Infrastructure",
    dept_gas: "Gas Pipeline (MNGL)",
    dept_drainage: "Drainage & Sewerage",
    dept_telecom: "Telecom & Smart Fiber",

    nmc_title: "NMC Central Coordination Dashboard",
    nmc_subtitle: "Corporation-wide real-time tracking of active municipal works, inter-department conflict risks, civic complaints, and financial budget allocation.",
    
    stat_total_projects: "Total Projects",
    stat_active_projects: "Active Works",
    stat_completed_projects: "Completed",
    stat_high_risk: "High-Risk Conflicts",
    stat_detected_conflicts: "Detected Conflicts",
    stat_city_budget: "Sanctioned City Budget",
    stat_budget_spent: "Budget Spent",
    stat_public_complaints: "Public Complaints",
    stat_open_complaints: "Pending Complaints",
    stat_resolved_complaints: "Resolved Complaints",

    budget_title: "Departmental Budget Allocation & Utilization",
    budget_allocated: "Allocated Budget",
    budget_spent: "Spent So Far",
    budget_remaining: "Remaining Balance",
    budget_utilization: "Utilization %",
    funding_source: "Funding Source",

    dept_view_only_notice: "Logged in as {dept} Department — Showing work and complaints exclusive to your department.",
    dept_action_new: "+ Add Department Project",
    dept_action_complaints: "Resolve Complaints",

    public_title: "Nagpur Citizen Portal & Grievance Cell",
    public_subtitle: "Stay updated on active civic works in your area and submit public complaints directly to Nagpur Municipal Corporation.",
    raise_complaint: "Raise New Complaint",
    complaint_title: "Complaint Title",
    complaint_desc: "Detailed Description",
    complaint_dept: "Target Department",
    complaint_cat: "Issue Category",
    complaint_address: "Location Address",
    citizen_name: "Your Name",
    citizen_phone: "Phone Number",
    submit_complaint: "Submit Complaint to NMC",
    track_complaints: "Public Grievances & Live Status",

    helpline_title: "Nagpur Municipal & Departmental Helplines",
    helpline_subtitle: "24x7 Emergency Contact Directory for Citizens & Department Coordination",
    call_now: "Call Now",
    copy_num: "Copy Number",
    copied: "Copied!",

    status_open: "Open",
    status_in_progress: "In Progress",
    status_resolved: "Resolved",
    status_rejected: "Rejected",

    quick_demo_login: "Quick Demo Role Switcher:",
  },

  hi: {
    brand_sub: "नागपुर महानगर पालिका",
    nav_nmc_admin: "एनएमसी मुख्य प्रशासन",
    nav_dept_dashboard: "विभाग डैशबोर्ड",
    nav_public_portal: "नागरिक सेवा पोर्टल",
    nav_city_map: "शहर का नक्शा",
    nav_all_projects: "सभी परियोजना सूची",
    nav_whatif: "व्हाट-इफ सिम्युलेटर",
    nav_helplines: "आपातकालीन हेल्पलाइन",

    login_button: "लॉग इन करें",
    signup_button: "साइन अप करें",
    logout_button: "लॉग आउट",
    guest_user: "नागरिक अतिथि",
    role_nmc_admin: "एनएमसी मुख्य प्रशासक",
    role_department: "विभाग अधिकारी",
    role_public: "नागरिक / जनता",

    dept_water: "जल आपूर्ति विभाग",
    dept_electricity: "विद्युत एवं स्ट्रीटलाइट",
    dept_road: "सड़क एवं आधारभूत संरचना",
    dept_gas: "गैस पाइपलाइन (MNGL)",
    dept_drainage: "जल निकासी एवं सीवरेज",
    dept_telecom: "दूरसंचार एवं स्मार्ट फाइबर",

    nmc_title: "एनएमसी केंद्रीय समन्वय डैशबोर्ड",
    nmc_subtitle: "नागपुर नगर निगम की सभी चालू परियोजनाओं, अंतर-विभागीय टकरावों, जन शिकायतों और बजट का वास्तविक समय में अवलोकन।",

    stat_total_projects: "कुल परियोजनाएं",
    stat_active_projects: "सक्रिय कार्य",
    stat_completed_projects: "पूर्ण कार्य",
    stat_high_risk: "उच्च जोखिम टकराव",
    stat_detected_conflicts: "पहचाने गए टकराव",
    stat_city_budget: "स्वीकृत शहर बजट",
    stat_budget_spent: "खर्च किया गया बजट",
    stat_public_complaints: "जन शिकायतें",
    stat_open_complaints: "लंबित शिकायतें",
    stat_resolved_complaints: "निपटाई गई शिकायतें",

    budget_title: "विभागीय बजट आवंटन एवं उपयोग",
    budget_allocated: "आवंटित बजट",
    budget_spent: "अब तक का खर्च",
    budget_remaining: "शेष राशि",
    budget_utilization: "उपयोग %",
    funding_source: "फंडिंग स्रोत",

    dept_view_only_notice: "{dept} विभाग के रूप में लॉग इन हैं — केवल आपके विभाग से संबंधित कार्य और शिकायतें दिखाई दे रही हैं।",
    dept_action_new: "+ नई विभागीय परियोजना जोड़ें",
    dept_action_complaints: "शिकायतों का समाधान करें",

    public_title: "नागपुर नागरिक पोर्टल और शिकायत निवारण सेल",
    public_subtitle: "अपने क्षेत्र में जारी नगर विकास कार्यों की जानकारी प्राप्त करें और सीधे नागपुर महानगर पालिका में शिकायत दर्ज करें।",
    raise_complaint: "नई शिकायत दर्ज करें",
    complaint_title: "शिकायत का शीर्षक",
    complaint_desc: "विस्तृत विवरण",
    complaint_dept: "संबंधित विभाग",
    complaint_cat: "समस्या श्रेणी",
    complaint_address: "स्थान का पता",
    citizen_name: "आपका नाम",
    citizen_phone: "फोन नंबर",
    submit_complaint: "एनएमसी को शिकायत भेजें",
    track_complaints: "सार्वजनिक शिकायतें एवं स्थिति",

    helpline_title: "नागपुर महानगर पालिका एवं विभागीय हेल्पलाइन",
    helpline_subtitle: "नागरिकों और विभागीय समन्वय के लिए 24x7 आपातकालीन संपर्क निर्देशिका",
    call_now: "कॉल करें",
    copy_num: "नंबर कॉपी करें",
    copied: "कॉपी हो गया!",

    status_open: "खुली है",
    status_in_progress: "प्रगति पर है",
    status_resolved: "हल कर दी गई",
    status_rejected: "अस्वीकृत",

    quick_demo_login: "त्वरित डेमो लॉगिन रोल चुनें:",
  },

  mr: {
    brand_sub: "नागपूर महानगरपालिका",
    nav_nmc_admin: "एनएमसी मुख्य प्रशासन",
    nav_dept_dashboard: "विभाग डॅशबोर्ड",
    nav_public_portal: "नागरीक सेवा पोर्टल",
    nav_city_map: "शहर नकाशा",
    nav_all_projects: "सर्व प्रकल्प यादी",
    nav_whatif: "व्हॉट-इफ सिम्युलेटर",
    nav_helplines: "आपत्कालीन हेल्पलाइन",

    login_button: "लॉग इन करा",
    signup_button: "साइन अप करा",
    logout_button: "लॉग आउट",
    guest_user: "नागरिक अतिथी",
    role_nmc_admin: "एनएमसी मुख्य प्रशासक",
    role_department: "विभाग अधिकारी",
    role_public: "नागरिक / जनता",

    dept_water: "पाणी पुरवठा विभाग",
    dept_electricity: "विद्युत व पथदिवे विभाग",
    dept_road: "रस्ते व पायाभूत सुविधा",
    dept_gas: "गॅस पाइपलाइन (MNGL)",
    dept_drainage: "ड्रेनेज व सांडपाणी विभाग",
    dept_telecom: "दूरसंचार व स्मार्ट फायबर",

    nmc_title: "एनएमसी मध्यवर्ती समन्वय डॅशबोर्ड",
    nmc_subtitle: "नागपूर महानगरपालिकेच्या सर्व चालू कामांचे, आंतर-विभागीय अडथळ्यांचे, सार्वजनिक तक्रारींचे व अर्थसंकल्पाचे थेट व्यवस्थापन.",

    stat_total_projects: "एकूण प्रकल्प",
    stat_active_projects: "चालू कामे",
    stat_completed_projects: "पूर्ण झालेली कामे",
    stat_high_risk: "उच्च धोक्याचे अडथळे",
    stat_detected_conflicts: "शोधलेले अडथळे",
    stat_city_budget: "मंजूर शहर अर्थसंकल्प",
    stat_budget_spent: "झालेला खर्च",
    stat_public_complaints: "सार्वजनिक तक्रारी",
    stat_open_complaints: "प्रलंबित तक्रारी",
    stat_resolved_complaints: "सोडवलेल्या तक्रारी",

    budget_title: "विभागीय अर्थसंकल्प वाटप व वापर",
    budget_allocated: "वाटप केलेला निधी",
    budget_spent: "झालेला खर्च",
    budget_remaining: "उर्वरित निधी",
    budget_utilization: "वापर टक्केवारी",
    funding_source: "निधी स्रोत",

    dept_view_only_notice: "{dept} विभाग म्हणून लॉग इन आहात — फक्त तुमच्या विभागाशी संबंधित कामे व तक्रारी दिसत आहेत.",
    dept_action_new: "+ नवीन विभागीय प्रकल्प जोडा",
    dept_action_complaints: "तक्रारींचे निवारण करा",

    public_title: "नागपूर नागरिक पोर्टल व तक्रार निवारण कक्ष",
    public_subtitle: "तुमच्या परिसरातील चालू कामांची माहिती मिळवा आणि थेट नागपूर महानगरपालिकेकडे तक्रार नोंदवा.",
    raise_complaint: "नवीन तक्रार नोंदवा",
    complaint_title: "तक्रारीचे नाव",
    complaint_desc: "सविस्तर माहिती",
    complaint_dept: "संबंधित विभाग",
    complaint_cat: "समस्येचा प्रकार",
    complaint_address: "ठिकाणाचा पत्ता",
    citizen_name: "तुमचे नाव",
    citizen_phone: "फोन नंबर",
    submit_complaint: "एनएमसीकडे तक्रार पाठवा",
    track_complaints: "सार्वजनिक तक्रारी व सद्यस्थिती",

    helpline_title: "नागपूर महानगरपालिका व विभागीय हेल्पलाइन",
    helpline_subtitle: "नागरिक व विभागीय समन्वयासाठी २४x७ आपत्कालीन संपर्क क्रमांक",
    call_now: "कॉल करा",
    copy_num: "क्रमांक कॉपी करा",
    copied: "कॉपी झाले!",

    status_open: "उघडी आहे",
    status_in_progress: "काम सुरू आहे",
    status_resolved: "सोडवली गेली",
    status_rejected: "नाकारली",

    quick_demo_login: "त्वरित डेमो लॉगिन भूमिका निवडा:",
  },

  "hi-en": {
    brand_sub: "Nagpur Municipal Corporation",
    nav_nmc_admin: "NMC Main Dashboard",
    nav_dept_dashboard: "Dept Work Dashboard",
    nav_public_portal: "Public Citizen Portal",
    nav_city_map: "Nagpur City Map",
    nav_all_projects: "All Projects List",
    nav_whatif: "What-If Simulator",
    nav_helplines: "Emergency Helplines",

    login_button: "Log In Karo",
    signup_button: "Sign Up",
    logout_button: "Log Out",
    guest_user: "Public Guest",
    role_nmc_admin: "NMC Main Admin",
    role_department: "Dept Officer",
    role_public: "Citizen Public",

    dept_water: "Water Department",
    dept_electricity: "Electricity & Streetlights",
    dept_road: "Road & Infrastructure",
    dept_gas: "Gas Pipeline (MNGL)",
    dept_drainage: "Drainage & Sewerage",
    dept_telecom: "Telecom & Fiber",

    nmc_title: "NMC Central Coordination Dashboard",
    nmc_subtitle: "Nagpur ke saare ongoing work, department conflicts, public complaints aur budget analytics real-time me dekho.",

    stat_total_projects: "Total Projects",
    stat_active_projects: "Active Work",
    stat_completed_projects: "Completed Work",
    stat_high_risk: "High-Risk Conflicts",
    stat_detected_conflicts: "Detected Conflicts",
    stat_city_budget: "Total City Budget",
    stat_budget_spent: "Budget Spent",
    stat_public_complaints: "Public Complaints",
    stat_open_complaints: "Pending Complaints",
    stat_resolved_complaints: "Resolved Complaints",

    budget_title: "Department Wise Budget & Expenditure",
    budget_allocated: "Allocated Budget",
    budget_spent: "Spent Money",
    budget_remaining: "Remaining Balance",
    budget_utilization: "Utilization %",
    funding_source: "Funding Source",

    dept_view_only_notice: "Aap {dept} Department se logged in ho — Sirf aapke department ka work aur complaints dikhai de raha hai.",
    dept_action_new: "+ Naya Dept Project Banao",
    dept_action_complaints: "Complaints Solve Karo",

    public_title: "Nagpur Citizen Portal & Grievance Help",
    public_subtitle: "Apne area me chal rahe work updates dekho aur NMC ko direct complaint raise karo.",
    raise_complaint: "Nayi Complaint Raise Karo",
    complaint_title: "Complaint Title",
    complaint_desc: "Detail Information",
    complaint_dept: "Kis Department ki hai?",
    complaint_cat: "Issue Category",
    complaint_address: "Exact Location Address",
    citizen_name: "Aapka Naam",
    citizen_phone: "Mobile Number",
    submit_complaint: "NMC ko Complaint Send Karo",
    track_complaints: "Public Complaints & Live Status",

    helpline_title: "Nagpur NMC & Emergency Helpline Numbers",
    helpline_subtitle: "24x7 Emergency Contact Directory for Nagpur Citizens & Dept Staff",
    call_now: "Call Karo",
    copy_num: "Copy Number",
    copied: "Copied!",

    status_open: "Open",
    status_in_progress: "Work Chal Raha Hai",
    status_resolved: "Solve Ho Gaya",
    status_rejected: "Reject Hua",

    quick_demo_login: "Quick Demo Role Switch Karo:",
  },
};

export function t(key, lang = "en") {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  return dict[key] || TRANSLATIONS.en[key] || key;
}

export function formatINR(amount) {
  if (amount === undefined || amount === null) return "₹0";
  const num = Number(amount);
  if (num >= 10000000) {
    return `₹${(num / 10000000).toFixed(2)} Cr`;
  } else if (num >= 100000) {
    return `₹${(num / 100000).toFixed(2)} Lakh`;
  }
  return `₹${num.toLocaleString("en-IN")}`;
}
