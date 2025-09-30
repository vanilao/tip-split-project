export const translations = {
  th: {
    // Common
    common: {
      save: 'บันทึก',
      cancel: 'ยกเลิก',
      back: 'กลับ',
      reset: 'รีเซ็ต',
      share: 'แชร์',
      delete: 'ลบ',
      confirm: 'ยืนยัน',
      loading: 'กำลังโหลด...',
      error: 'เกิดข้อผิดพลาด',
      success: 'สำเร็จ',
    },
    
    // Home Screen
    home: {
      title: 'TipSplit',
      subtitle: 'แบ่งบิลง่ายๆ กับเพื่อน',
      startCalculating: 'เริ่มคำนวณ',
      unequalSplit: 'แบ่งบิลไม่เท่ากัน',
      history: 'ประวัติการคำนวณ',
      tippingInfo: 'ข้อมูลเกี่ยวกับทิป',
      footerText: 'คำนวณทิปและแบ่งบิลอย่างยุติธรรม',
    },
    
    // Calculator Screen
    calculator: {
      title: 'คำนวณทิปและแบ่งบิล',
      billAmount: 'ยอดบิล',
      numberOfPeople: 'จำนวนคน',
      tipPercentage: 'เปอร์เซ็นต์ทิป',
      customTip: 'หรือระบุเอง (%)',
      saveCalculation: 'บันทึกการคำนวณ',
      shareResult: '📤 แชร์ผลลัพธ์',
      resultTitle: '💰 ผลการคำนวณ',
      tipAmount: 'ทิป',
      totalAmount: 'ยอดรวม',
      perPerson: 'ต่อคน',
      billAmountHint: 'กรอกยอดเงินที่ต้องการคำนวณทิป',
      peopleHint: 'กรอกจำนวนคนที่จะแบ่งบิล',
      tipHint: 'กรอกเปอร์เซ็นต์ทิปที่ต้องการ',
    },
    
    // Unequal Split Screen
    unequalSplit: {
      title: 'แบ่งบิลไม่เท่ากัน',
      totalBill: 'ยอดบิลรวม',
      tipPercentage: 'เปอร์เซ็นต์ทิป (%)',
      peopleList: 'รายการคน',
      addPerson: '+ เพิ่มคน',
      personName: 'ชื่อคน',
      personAmount: 'ยอด',
      totalAmount: 'ยอดรวม',
      amountsMustMatch: 'ยอดรวมของแต่ละคนต้องเท่ากับยอดบิลรวม',
      resultTitle: '💰 ผลการคำนวณ',
      totalTip: 'ทิปรวม',
      totalAmount: 'ยอดรวม',
      billSplit: 'การแบ่งบิล',
      tipShare: 'ทิป',
      equals: '=',
    },
    
    // History Screen
    history: {
      title: 'ประวัติการคำนวณ',
      emptyTitle: 'ยังไม่มีประวัติ',
      emptySubtitle: 'เริ่มคำนวณทิปเพื่อดูประวัติที่นี่',
      startCalculating: 'เริ่มคำนวณ',
      itemsCount: 'รายการ',
      clearAll: 'ลบทั้งหมด',
      clearAllConfirm: 'คุณแน่ใจหรือไม่ที่จะลบประวัติการคำนวณทั้งหมด?',
      deleteItem: 'ลบรายการ',
      deleteItemConfirm: 'คุณแน่ใจหรือไม่ที่จะลบรายการนี้?',
      justNow: 'เมื่อสักครู่',
      hoursAgo: 'ชั่วโมงที่แล้ว',
      daysAgo: 'วันที่แล้ว',
      tip: 'ทิป',
      people: 'คน',
      perPerson: 'ต่อคน',
    },
    
    // Info Screen
    info: {
      title: 'ข้อมูลเกี่ยวกับทิป',
      subtitle: 'มารยาทการให้ทิปในประเทศต่างๆ',
      tip: 'เคล็ดลับ: ตรวจสอบใบเสร็จก่อนให้ทิป เพราะบางร้านอาจรวมค่าบริการแล้ว',
      standard: 'มาตรฐาน',
      notes: 'หมายเหตุ',
      context: 'บริบท',
    },
    
    // Validation Messages
    validation: {
      billAmountRequired: 'ยอดบิลต้องมากกว่า 0',
      peopleRequired: 'จำนวนคนต้องเป็นตัวเลขมากกว่า 0',
      tipPercentageRequired: 'เปอร์เซ็นต์ทิปต้องอยู่ระหว่าง 0-100',
    },
    
    // Success Messages
    success: {
      calculationSaved: 'การคำนวณถูกบันทึกในประวัติแล้ว',
      calculationShared: 'ผลการคำนวณถูกคัดลอกไปยังคลิปบอร์ดแล้ว',
    },
    
    // Error Messages
    error: {
      saveFailed: 'ไม่สามารถบันทึกการคำนวณได้',
      shareFailed: 'ไม่สามารถแชร์ผลการคำนวณได้',
      shareNotAvailable: 'ระบบแชร์ไม่พร้อมใช้งาน',
    },
  },
  
  en: {
    // Common
    common: {
      save: 'Save',
      cancel: 'Cancel',
      back: 'Back',
      reset: 'Reset',
      share: 'Share',
      delete: 'Delete',
      confirm: 'Confirm',
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
    },
    
    // Home Screen
    home: {
      title: 'TipSplit',
      subtitle: 'Easy bill splitting with friends',
      startCalculating: 'Start Calculating',
      unequalSplit: 'Unequal Split',
      history: 'Calculation History',
      tippingInfo: 'Tipping Information',
      footerText: 'Calculate tips and split bills fairly',
    },
    
    // Calculator Screen
    calculator: {
      title: 'Calculate Tips & Split Bills',
      billAmount: 'Bill Amount',
      numberOfPeople: 'Number of People',
      tipPercentage: 'Tip Percentage',
      customTip: 'Or specify custom (%)',
      saveCalculation: 'Save Calculation',
      shareResult: '📤 Share Result',
      resultTitle: '💰 Calculation Result',
      tipAmount: 'Tip',
      totalAmount: 'Total',
      perPerson: 'Per Person',
      billAmountHint: 'Enter the bill amount to calculate tip',
      peopleHint: 'Enter number of people to split the bill',
      tipHint: 'Enter the tip percentage you want',
    },
    
    // Unequal Split Screen
    unequalSplit: {
      title: 'Unequal Bill Split',
      totalBill: 'Total Bill',
      tipPercentage: 'Tip Percentage (%)',
      peopleList: 'People List',
      addPerson: '+ Add Person',
      personName: 'Person Name',
      personAmount: 'Amount',
      totalAmount: 'Total Amount',
      amountsMustMatch: 'Total of individual amounts must equal total bill',
      resultTitle: '💰 Calculation Result',
      totalTip: 'Total Tip',
      totalAmount: 'Total Amount',
      billSplit: 'Bill Split',
      tipShare: 'Tip',
      equals: '=',
    },
    
    // History Screen
    history: {
      title: 'Calculation History',
      emptyTitle: 'No History Yet',
      emptySubtitle: 'Start calculating tips to see history here',
      startCalculating: 'Start Calculating',
      itemsCount: 'items',
      clearAll: 'Clear All',
      clearAllConfirm: 'Are you sure you want to clear all calculation history?',
      deleteItem: 'Delete Item',
      deleteItemConfirm: 'Are you sure you want to delete this item?',
      justNow: 'Just now',
      hoursAgo: 'hours ago',
      daysAgo: 'days ago',
      tip: 'tip',
      people: 'people',
      perPerson: 'per person',
    },
    
    // Info Screen
    info: {
      title: 'Tipping Information',
      subtitle: 'Tipping etiquette around the world',
      tip: '💡 Tip: Check the bill before tipping as some restaurants may include service charge',
      standard: 'Standard',
      notes: 'Notes',
      context: 'Context',
    },
    
    // Validation Messages
    validation: {
      billAmountRequired: 'Bill amount must be greater than 0',
      peopleRequired: 'Number of people must be at least 1',
      tipPercentageRequired: 'Tip percentage must be between 0-100',
    },
    
    // Success Messages
    success: {
      calculationSaved: 'Calculation saved to history',
      calculationShared: 'Calculation result copied to clipboard',
    },
    
    // Error Messages
    error: {
      saveFailed: 'Unable to save calculation',
      shareFailed: 'Unable to share calculation',
      shareNotAvailable: 'Sharing system not available',
    },
  },
};

export type Language = 'th' | 'en';
export type TranslationKey = keyof typeof translations.th;
