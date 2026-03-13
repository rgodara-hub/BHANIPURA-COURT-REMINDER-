import React, { useState, useEffect } from "react";

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStaff, setSelectedStaff] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [showStaffForm, setShowStaffForm] = useState(false);
  const [showWarrantGenerator, setShowWarrantGenerator] = useState(false);
  const [stats, setStats] = useState({});
  const [warrants, setWarrants] = useState([]);
  const [staffList, setStaffList] = useState({});
  const [filterStatus, setFilterStatus] = useState("all");
  const [editingStaff, setEditingStaff] = useState(null);
  const [reassignWarrant, setReassignWarrant] = useState(null);

  const INITIAL_STAFF = {
    "173": { name: "VIRAT SINGH", phone: "919799656452" },
    "1145": { name: "PALARAM", phone: "919587280384" },
    "1178": { name: "ANIL", phone: "919588098750" },
    "487": { name: "ANIL", phone: "919024278710" },
    "1247": { name: "BHADAR RAM", phone: "917742962946" },
    "192": { name: "BHOJU RAM", phone: "918875819181" },
    "253": { name: "DEEPIKA", phone: "918385068360" },
    "1024": { name: "DHARMENDRA", phone: "919414690653" },
    "1302": { name: "MOOLCHAND", phone: "919799965259" },
    "478": { name: "PAWAN", phone: "919549070962" },
    "772": { name: "SURENDAR", phone: "919929278243" },
    "1229": { name: "SURENDAR", phone: "918094376003" },
    "624": { name: "RAMESH", phone: "918824388895" },
    "956": { name: "NITESH", phone: "917742981550" },
    "1058": { name: "MANISH KUMAR", phone: "918003489301" }
  };

  
const INITIAL_WARRANTS = [
  { 
    id: 1, 
    type: "BW", 
    court: "DJ COURT CHURU ", 
    case: "SONU (46/2024)", 
    target: "SUBHASH HC 58", 
    date: "23.01.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "01.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 2, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "KULVEER (16/24)", 
    target: "ARVIND SINGH CI SHO BHNPR", 
    date: "27.02.2026", 
    fc: "624", 
    status: "pending", 
    receipt: "05.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 3, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "SURESH CHAND (33/24)", 
    target: "RAISINGH SI", 
    date: "26.02.2026", 
    fc: "173", 
    status: "pending", 
    receipt: "05.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 4, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "GURWINDER SINGH(64/22)", 
    target: "VINOD HC 2044 AND ANIL(CIVIL)", 
    date: "24.03.2026", 
    fc: "624", 
    status: "pending", 
    receipt: "05.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 5, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "LALCHAND (111/21)", 
    target: "DILAWAR FC AND DOCTOR MUKUL", 
    date: "11.02.2026", 
    fc: "1024", 
    status: "pending", 
    receipt: "05.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 6, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "SHANKARLAL (11/24)", 
    target: "DR. CHANDAN MOTHSARA", 
    date: "18.03.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "05.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 7, 
    type: "BW", 
    court: "JM SDS ", 
    case: "JAFAR VGERH(47/2016)", 
    target: "MUKHRAM POTLIYA AND FC 623,891", 
    date: "23.01.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "05.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 8, 
    type: "BW", 
    court: "JM SDS ", 
    case: "AMANPREET (42/2019)", 
    target: "YAKUB,MAHAVEER,AMILAL,DINDYAL", 
    date: "20.01.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "05.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 9, 
    type: "BW", 
    court: "JM SDS ", 
    case: "RAJURAM VGERH(344/2019)", 
    target: "PHULARAM, PAWAN, BHANWARI", 
    date: "28.01.2026", 
    fc: "1058", 
    status: "pending", 
    receipt: "05.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 10, 
    type: "BW", 
    court: "JM SDS ", 
    case: "JAISARAM VGERH(49/2019)", 
    target: "DR. RAJESH GUPTA, HC 113, MALKIT", 
    date: "05.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "05.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 11, 
    type: "BW", 
    court: "JM SDS ", 
    case: "GURWINDWR S. (601/2024)", 
    target: "GURWINDER SINGH", 
    date: "15.01.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "05.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 12, 
    type: "BW", 
    court: "JM SDS ", 
    case: "RINKUDUTT (141/15)", 
    target: "VIRAT FC 173 MAFRURI", 
    date: "12.01.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "07.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 13, 
    type: "BW", 
    court: "ACJM SDS ", 
    case: "IKBAL (824/2017)", 
    target: "HC 91, RAJVEER SHO, HARIRAM", 
    date: "17.01.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 14, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "ANJOT SINGH(34/24)", 
    target: "HC 94, RAISINGH SHO", 
    date: "17.01.2026", 
    fc: "173", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 15, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "ANJOT SINGH(34/24)", 
    target: "LADHU SINGH", 
    date: "17.01.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 16, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "RAMCHANDAR (06/2023)", 
    target: "SUBHASH SI", 
    date: "24.03.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 17, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "JASNATH (04/2024)", 
    target: "GOURAV SHO, RATANLAL SI", 
    date: "24.03.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 18, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "JAYLAL VGERH (08/2023)", 
    target: "DR. PK PEDIWAL", 
    date: "25.02.2026", 
    fc: "487", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 19, 
    type: "BW", 
    court: "JJB CHURU ", 
    case: "ROHITASH (110/2025)", 
    target: "RANVEER,HIRALAL,RAMPRATAP", 
    date: "05.03.2026", 
    fc: "1024", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 20, 
    type: "BW", 
    court: "ACJM SDS ", 
    case: "MOHANLAL (393/20)", 
    target: "KEDARMAL SI, FC 1229", 
    date: "23.01.2026", 
    fc: "173", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 21, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "GOPAL (42/24)", 
    target: "FC 735, HC 58", 
    date: "03.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 22, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "MADANLAL (32/25)", 
    target: "SAJJANRAM, NORANGDAS", 
    date: "22.01.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 23, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "JASVEER SINGH (35/23)", 
    target: "HC 11, HC 2050", 
    date: "30.01.2026", 
    fc: "173", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 24, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "JASVEER SINGH (35/23)", 
    target: "MAHENDRA ASI", 
    date: "29.01.2026", 
    fc: "173", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 25, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "KAMLESH VGERH (44/22)", 
    target: "SUBHASH SI, JAISINGH", 
    date: "19.03.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 26, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "SUBHASH (24/22)", 
    target: "FC 1229", 
    date: "22.01.2026", 
    fc: "624", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 27, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "KARAMJEET (53/22)", 
    target: "FC 1368, MALKIT SI", 
    date: "19.03.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 28, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "AIDAN VGERH (152/17)", 
    target: "RAJVEER SI", 
    date: "21.01.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 29, 
    type: "BW", 
    court: "ADJ SC-ST CHURU ", 
    case: "MULARAM (118/2020)", 
    target: "VIJAY DALLUSAR", 
    date: "22.01.2026", 
    fc: "624", 
    status: "pending", 
    receipt: "13.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 30, 
    type: "BW", 
    court: "DJ CHURU ", 
    case: "MUKESH KHA (57/25)", 
    target: "MONIKA", 
    date: "19.01.2026", 
    fc: "772", 
    status: "pending", 
    receipt: "17.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 31, 
    type: "BW", 
    court: "ADJ SC-ST CHURU ", 
    case: "IMILAL GIR (27/20)", 
    target: "DEVILAL", 
    date: "22.01.2026", 
    fc: "624", 
    status: "pending", 
    receipt: "18.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 32, 
    type: "BW", 
    court: "ADJ SC-ST CHURU ", 
    case: "IMILAL GIR (27/20)", 
    target: "MOMAN GIR", 
    date: "22.01.2026", 
    fc: "624", 
    status: "pending", 
    receipt: "18.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 33, 
    type: "BW", 
    court: "ACJM SDS ", 
    case: "ISLAM KHAN (163/20)", 
    target: "SHAMSHAD, SHARUKH,AFTAB", 
    date: "22.01.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "18.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 34, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "RAJENDAR SINGH(12/25)", 
    target: "RAISINGH SI", 
    date: "30.01.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "21.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 35, 
    type: "BW", 
    court: "ADJ CHURU ", 
    case: "BHOM SINGH (112/20)", 
    target: "MAKIYAT SI", 
    date: "27.01.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "21.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 36, 
    type: "BW", 
    court: "ADJ SC-ST CHURU ", 
    case: "UMMED SINGH (38/21)", 
    target: "BHANIRAM", 
    date: "28.01.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 37, 
    type: "BW", 
    court: "ADJ SC-ST CHURU ", 
    case: "UMMED SINGH (38/21)", 
    target: "LALCHAND", 
    date: "28.01.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 38, 
    type: "BW", 
    court: "ADJ SC-ST CHURU ", 
    case: "UMMED SINGH (38/21)", 
    target: "SUMITRA", 
    date: "28.01.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 39, 
    type: "BW", 
    court: "ADJ SC-ST CHURU ", 
    case: "LAXMINARAYAN (63/23)", 
    target: "KAMLA JAITASAR", 
    date: "19.03.2026", 
    fc: "487", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 40, 
    type: "BW", 
    court: "ADJ SC-ST CHURU ", 
    case: "MULARAM (118/23)", 
    target: "MALKIYAT SI", 
    date: "05.02.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 41, 
    type: "BW", 
    court: "ADJ SC-ST CHURU ", 
    case: "MULARAM (118/23)", 
    target: "VIJAY ROLASAR", 
    date: "05.02.2026", 
    fc: "624", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 42, 
    type: "BW", 
    court: "ADJ SC-ST CHURU ", 
    case: "MULARAM (118/23)", 
    target: "GIRDHARI LAL CO", 
    date: "05.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 43, 
    type: "BW", 
    court: "ADJ SC-ST CHURU ", 
    case: "LAXMINARAYAN (63/23)", 
    target: "RAMLAL JAITASAR", 
    date: "19.03.2026", 
    fc: "487", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 44, 
    type: "BW", 
    court: "ADJ SC-ST CHURU ", 
    case: "PAWAN (111/23)", 
    target: "REWANT GIR", 
    date: "24.03.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 45, 
    type: "BW", 
    court: "ADJ S ELEC CHURU ", 
    case: "MANURAM (48/24)", 
    target: "MOHAN LAL ASI", 
    date: "24.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 46, 
    type: "BW", 
    court: "ADJ S ELEC CHURU ", 
    case: "MANURAM (48/24)", 
    target: "ANIL KUMAR FC 1178", 
    date: "24.02.2026", 
    fc: "624", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 47, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "ANJOT SINGH (48/24)", 
    target: "LADHU SINGH BHOJASAR", 
    date: "28.01.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 48, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "SUBHASH (26/22)", 
    target: "SURENDRA FC 1229", 
    date: "05.02.2026", 
    fc: "624", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 49, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "SWAI SINGH (44/24)", 
    target: "SUBHASH HC 58, RAJENDRA FC 1137", 
    date: "06.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 50, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "SWAI SINGH (44/24)", 
    target: "SANDEEP FC 1204, KULDEEP FC 1098", 
    date: "06.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 51, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "MADAN LAL(32/25)", 
    target: "PIRATHA RAM, MEERA RAJASAR PANW", 
    date: "09.02.2026", 
    fc: "1247", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 52, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "RAKESH (31/24)", 
    target: "RAISINGH SI", 
    date: "25.02.2026", 
    fc: "173", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 53, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "PRAHLAD SINGH (109/21)", 
    target: "TARACHAND DHADHRIYA CHARNAN", 
    date: "05.03.2026", 
    fc: "772", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 54, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "SITARAM (76/21)", 
    target: "DR.(ANWAR,KAPIL,JITENDRA)", 
    date: "06.03.2026", 
    fc: "772", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 55, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "GAMESH ETC(39/21)", 
    target: "SURESH , PRITAM ,SURESH", 
    date: "13.03.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 56, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "DINESH (25/22)", 
    target: "OMPRAKASH HC, RAMESH HC", 
    date: "13.03.2026", 
    fc: "173", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 57, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "SANDIP VGERH (27/22)", 
    target: "HEMRAJ HC , RAMKISHAN ASI", 
    date: "04.04.2026", 
    fc: "173", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 58, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "SARABJIT (62/22)", 
    target: "OMPRAKASH HC, SURESH HC,MALKIT", 
    date: "10.04.2026", 
    fc: "173", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 59, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "BALRAJ (58/22)", 
    target: "GOURAV SI", 
    date: "10.04.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 60, 
    type: "BW", 
    court: "JM SDS ", 
    case: "DINARAM (970/19)", 
    target: "LOKENDRA , PAWAN , HARIKISHAN", 
    date: "25.02.2026", 
    fc: "173", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 61, 
    type: "BW", 
    court: "JM SDS ", 
    case: "RAMESHWAR LAL(333/19)", 
    target: "RAJURAM, UMESH , MALKIT", 
    date: "27.02.2026", 
    fc: "173", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 62, 
    type: "BW", 
    court: "JM SDS ", 
    case: "AMANPREET (421/19)", 
    target: "YAKUB BHADRA", 
    date: "24.03.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 63, 
    type: "BW", 
    court: "JM SDS ", 
    case: "AMANPREET (421/19)", 
    target: "DINDYAL NOHAR", 
    date: "24.03.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 64, 
    type: "BW", 
    court: "JM SDS ", 
    case: "AMANPREET (421/19)", 
    target: "MAHAVEER KARANPURA", 
    date: "24.03.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 65, 
    type: "BW", 
    court: "JM SDS ", 
    case: "AMANPREET (421/19)", 
    target: "AMILAL KARANPURA", 
    date: "24.03.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 66, 
    type: "BW", 
    court: "ADJ S ELEC CHURU ", 
    case: "NARENDRA KUMAR(175/24)", 
    target: "PAWAN FC 478", 
    date: "23.02.2026", 
    fc: "624", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 67, 
    type: "BW", 
    court: "ADJ S ELEC CHURU ", 
    case: "NARENDRA KUMAR(175/24)", 
    target: "LAXMINAYARAYAN", 
    date: "23.02.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 68, 
    type: "BW", 
    court: "ADJ SC-ST CHURU ", 
    case: "IMILAL GIRI (27/2020)", 
    target: "REWANT GIR DHANI DUDGIR", 
    date: "29.01.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "28.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 69, 
    type: "BW", 
    court: "ADJ SC-ST CHURU ", 
    case: "IMILAL GIRI (27/2020)", 
    target: "JAGDISH GIR DHANI DUDGIR", 
    date: "29.01.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "28.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 70, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "SANDEEP (117/2021)", 
    target: "CHHOTURAM AND 3 OTHER", 
    date: "17.04.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "28.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 71, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "BHERARAM (49/22)(44/21)", 
    target: "RAMCHANDRA HC 69 , VINOD HC 2044", 
    date: "10.04.2026", 
    fc: "624", 
    status: "pending", 
    receipt: "28.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 72, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "KISHANLAL (48/22)", 
    target: "MANOJ KUMAR, GIRDHARILAL", 
    date: "24.04.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "28.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 73, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "KAILASHCHANDRA (46/21)", 
    target: "SANJAY KHEJRA, VIJAY JAIPUR", 
    date: "02.04.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "28.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 74, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "BHOM SINGH (112/2020)", 
    target: "MALKIYAT SINGH SI", 
    date: "02.02.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "28.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 75, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "ANJOT SINGH (34/2024)", 
    target: "JAGDISH BHOJASAR, RAJENDRA ASI", 
    date: "07.02.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "28.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 76, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "KALURAM (577/16)(276/16)", 
    target: "MANIRAM, SITARAM, HANUMAN", 
    date: "24.02.2026", 
    fc: "1058", 
    status: "pending", 
    receipt: "29.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 77, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "LAKHVIR VGERH (194/2021)", 
    target: "PRTAPDAS, KESHARDEVI, GUGANRAM", 
    date: "26.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "29.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 78, 
    type: "BW", 
    court: "JM SDS ", 
    case: "RINKUDAT (614/15)(525/15)", 
    target: "MD SAIFUDEEN AND 3 OTHERS WB", 
    date: "16.02.2026", 
    fc: "772", 
    status: "pending", 
    receipt: "29.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 79, 
    type: "BW", 
    court: "JM SDS ", 
    case: "RINKUDAT (614/15)(525/15)", 
    target: "URMILA BIBI AND 4 OTHERS WB", 
    date: "17.02.2026", 
    fc: "772", 
    status: "pending", 
    receipt: "29.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 80, 
    type: "BW", 
    court: "JM SDS ", 
    case: "RINKUDAT (614/15)(525/15)", 
    target: "MO. IDRIS MTO, DR RAJESH, GOVRDHN", 
    date: "13.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "29.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 81, 
    type: "BW", 
    court: "JM SDS ", 
    case: "SHRWAN SINGH (505/2025)", 
    target: "SHRWAN SINGH SAWAR", 
    date: "09.02.2026", 
    fc: "1058", 
    status: "pending", 
    receipt: "29.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 82, 
    type: "BW", 
    court: "JM SDS ", 
    case: "SHRWAN SINGH (504/2025)", 
    target: "SHRWAN SINGH  SAWAR", 
    date: "09.02.2026", 
    fc: "1058", 
    status: "pending", 
    receipt: "29.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 83, 
    type: "BW", 
    court: "JM SDS ", 
    case: "LAXMAN GIRI (974/2019)", 
    target: "SHARDA, SAJAN, MALKIYAT SI", 
    date: "24.03.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "29.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 84, 
    type: "BW", 
    court: "JM SDS ", 
    case: "DINDYAL VGERH (375/19)", 
    target: "HC 69, FC 1413, FC 258", 
    date: "18.03.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "29.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 85, 
    type: "BW", 
    court: "JM SDS ", 
    case: "GURVINDER SINGH (601/14)", 
    target: "GURVINDER SINGH RO MALOT", 
    date: "21.02.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "29.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 86, 
    type: "BW", 
    court: "JM SDS ", 
    case: "PURNARAM (510/2018)", 
    target: "HC 147, FC 1036, HC 69", 
    date: "23.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "29.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 87, 
    type: "BW", 
    court: "JM SDSJJB CHURU ", 
    case: "HARIRAM (979/2019)", 
    target: "HETRAM AND 3 OTHERS, TARSEM HC", 
    date: "17.03.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "29.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 88, 
    type: "BW", 
    court: "JM SDS ", 
    case: "SANDEEP SINGH (869/2023)", 
    target: "SUMAN KANWAR, GOURAV KHIRIYA SI", 
    date: "17.03.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "29.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 89, 
    type: "BW", 
    court: "ADJ SC-ST CHURU ", 
    case: "IMILAL GIRI (27/2020)", 
    target: "GAJU RAM DHANI DUDGIR", 
    date: "05.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "01.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 90, 
    type: "BW", 
    court: "ADJ SC-ST CHURU ", 
    case: "IMILAL GIRI (27/2020)", 
    target: "BAJRANGLAL DHANI DUDGIR", 
    date: "05.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "01.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 91, 
    type: "BW", 
    court: "ADJ SC-ST CHURU ", 
    case: "BHOM SINGH (112/2020)", 
    target: "MALKIYAT SINGH SI", 
    date: "09.02.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 92, 
    type: "BW", 
    court: "ADJ SC-ST CHURU ", 
    case: "BHAGARAM (28/2023)", 
    target: "REWANTRAM RO RATUSAR", 
    date: "04.04.2026", 
    fc: "1178", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 93, 
    type: "BW", 
    court: "ADJ S ELEC CHURU ", 
    case: "RAJENDRA DUDY (18/2023)", 
    target: "SUNIL FC 1276", 
    date: "12.02.2026", 
    fc: "624", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 94, 
    type: "BW", 
    court: "ADJ S ELEC CHURU ", 
    case: "RAJENDRA DUDY (18/2023)", 
    target: "MANISH FC 1058", 
    date: "12.02.2026", 
    fc: "624", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 95, 
    type: "BW", 
    court: "ADJ S ELEC CHURU ", 
    case: "SONU URF BHGWAN (46/24)", 
    target: "SUBHASH HC 58", 
    date: "27.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 96, 
    type: "BW", 
    court: "ADJJB CHURUJ S ELEC CHURU ", 
    case: "SONU URF BHGWAN (46/24)", 
    target: "DOULATRAM HC 94", 
    date: "27.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 97, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "RAJENDRA SINGH (12/2025)", 
    target: "RAISINGH SI", 
    date: "24.04.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 98, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "JASWIR ETC (35/2023)", 
    target: "GOP SINGH HC, SULTAN HC", 
    date: "26.02.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 99, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "JASWIR ETC (35/2023)", 
    target: "MAHENDRA ASI", 
    date: "19.02.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 100, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "VISHNU ETC (99/2021)", 
    target: "NARAYAN BAJIYA RPS", 
    date: "27.03.2026", 
    fc: "487", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 101, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "HARJINDRA SINGH (50/2022)", 
    target: "RAMESH HC 118, RAMCHANDAR HC 69", 
    date: "24.04.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 102, 
    type: "BW", 
    court: "ACJM SDS ", 
    case: "AAIDAN ETC (152/2017)", 
    target: "RAJVIR SINGH SI", 
    date: "24.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 103, 
    type: "BW", 
    court: "JM SDS ", 
    case: "MULARAM (489/15)(431/15)", 
    target: "RANVIR,BALWIR, SUMER  RO RANASAR", 
    date: "09.02.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 104, 
    type: "BW", 
    court: "JM SDS ", 
    case: "MULARAM (489/15)(431/15)", 
    target: "KASHYAP SINGH SI , ASHOK BISHNOI CI", 
    date: "09.02.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 105, 
    type: "BW", 
    court: "JM SDS ", 
    case: "VINOD VGERH (402/2018)", 
    target: "TILOCHAND AND 2 OTHRS, RAJIV SI", 
    date: "23.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 106, 
    type: "BW", 
    court: "JM SDS ", 
    case: "KALURAM (315/2018)", 
    target: "CHHOTURAM AND 3 OTHRS JAITASAR", 
    date: "30.03.2026", 
    fc: "487", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 107, 
    type: "BW", 
    court: "JM SDS ", 
    case: "AMIT KUMAR (559/2018)", 
    target: "RAMNIWAS , SHRWAN AND 2 OTHERS", 
    date: "23.03.2026", 
    fc: "487", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 108, 
    type: "BW", 
    court: "JM SDS ", 
    case: "TIRTH SINGH (461/2018)", 
    target: "RAJIV ROYAL SI", 
    date: "19.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 109, 
    type: "BW", 
    court: "JM SDS ", 
    case: "LALCHAND (428/2018)", 
    target: "RAKESH, HEMRAJ HC , RAJIV ROYAL SI", 
    date: "18.03.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 110, 
    type: "BW", 
    court: "JM SDS ", 
    case: "KULDEEP (272/2019)", 
    target: "INDRA, BHUPJI, BALWANTI, SARDUL", 
    date: "18.03.2026", 
    fc: "487", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 111, 
    type: "BW", 
    court: "JM SDS ", 
    case: "MANPREET SINGH (587/2024)", 
    target: "MANPREET SINGH MUKTSAR PB", 
    date: "25.03.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 112, 
    type: "BW", 
    court: "JM SDS ", 
    case: "JAFAR VGERH (47/16)(50/16)", 
    target: "MUKHRAM, HEMRAJ HC,HARDEEP FC", 
    date: "06.03.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 113, 
    type: "BW", 
    court: "JM SDS ", 
    case: "RAMKUMAR (771/16)", 
    target: "SUNIL SI , RAJVEER SI", 
    date: "04.03.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 114, 
    type: "BW", 
    court: "JM SDS ", 
    case: "LAL SINGH (572/16)(277/16)", 
    target: "GOVARDHAN HC", 
    date: "24.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 115, 
    type: "BW", 
    court: "ACJM SDS ", 
    case: "MUNTAF ALI (01/2014)", 
    target: "DIPAK, HANUMANDAS HC , DIPAK", 
    date: "10.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "06.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 116, 
    type: "BW", 
    court: "ACJM SDS ", 
    case: "ISHWAR SINGH (327/17)", 
    target: "SANJAY FC 953, SANDEEP FC 800", 
    date: "19.02.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "06.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 117, 
    type: "BW", 
    court: "JM SDS ", 
    case: "KRISHANLAL (406/2018)", 
    target: "MADANLAL KELNIA , SHYAM JI HC", 
    date: "17.03.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "06.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 118, 
    type: "BW", 
    court: "ADJ SDS ", 
    case: "GOPALRAM (42/24)", 
    target: "KULDEEP FC 1098", 
    date: "18.02.2026", 
    fc: "624", 
    status: "pending", 
    receipt: "06.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 119, 
    type: "BW", 
    court: "JM SDS ", 
    case: "JAGSEER SINGH (598/2015)", 
    target: "JAGSEER SINGH RO KOT FATTA PB", 
    date: "13.03.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "06.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 120, 
    type: "BW", 
    court: "JM SDS ", 
    case: "MOTI SINGH (24/2019)", 
    target: "SULTAN HC ,RAJVIR FC,RAMCHNDR HC", 
    date: "18.03.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "06.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 121, 
    type: "BW", 
    court: "JM SDS ", 
    case: "TILOKNATH ETC (531/2018)", 
    target: "SANGITA, LFC 467, SHELENDRA PRNCPL", 
    date: "18.02.2026", 
    fc: "1302", 
    status: "pending", 
    receipt: "06.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 122, 
    type: "BW", 
    court: "JM SDS ", 
    case: "SUMESH KUMAR (377/2018)", 
    target: "CHHOTU, RUGHVIR , HADMAN", 
    date: "23.02.2026", 
    fc: "624", 
    status: "pending", 
    receipt: "06.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 123, 
    type: "BW", 
    court: "JM SDS ", 
    case: "RAJENDRA SINGH (435/2020)", 
    target: "GOPIRAM RO DEWASAR", 
    date: "13.02.2026", 
    fc: "1178", 
    status: "pending", 
    receipt: "08.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 124, 
    type: "BW", 
    court: "JM SDS ", 
    case: "LAKHWINDER SINGH(561/18)", 
    target: "RANVEER, GANPATRAM, JAGDISH", 
    date: "13.02.2026", 
    fc: "1058", 
    status: "pending", 
    receipt: "08.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 125, 
    type: "BW", 
    court: "JM SDS ", 
    case: "LAXMANGIRI (974/2019)", 
    target: "SHARDA. SAJAN, JEEVGIRI", 
    date: "13.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "08.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 126, 
    type: "BW", 
    court: "JM SDS ", 
    case: "KULDEEP (730/2023)", 
    target: "KULDEEP RO POHADKA", 
    date: "05.03.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "08.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 127, 
    type: "BW", 
    court: "JM SDS ", 
    case: "SUBHASH (277/2019)", 
    target: "DHARMPAL HC,RAMESH HC,HC 69", 
    date: "18.02.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "08.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 128, 
    type: "BW", 
    court: "ACJM SDS ", 
    case: "SATTAR KHAN (470/2015)", 
    target: "SANDEEP FC 800", 
    date: "10.02.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "09.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 129, 
    type: "BW", 
    court: "ADJ SC-ST CHURU ", 
    case: "IMILAL GIRI (27/2020)", 
    target: "MAHENDRA GIR RO DHANI DUDGIR", 
    date: "19.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "09.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 130, 
    type: "BW", 
    court: "ADJ SC-ST CHURU ", 
    case: "IMILAL GIRI (27/2020)", 
    target: "PATRAM RO DHANI DUDGIR", 
    date: "19.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "09.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 131, 
    type: "BW", 
    court: "ADJ SC-ST CHURU ", 
    case: "IMILAL GIRI (27/2020)", 
    target: "DHANNGIR RO DHANI DUDGIR", 
    date: "19.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "09.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 132, 
    type: "AW", 
    court: "JM SDS ", 
    case: "HARIRAM (979/19)", 
    target: "HARIRAM", 
    date: "13.01.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "05.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 133, 
    type: "AW", 
    court: "JM SDS ", 
    case: "RAMKUMAR (771/16)(351/16)", 
    target: "ANISH/VIJAY", 
    date: "27.01.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "05.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 134, 
    type: "AW", 
    court: "ACJM SDS ", 
    case: "AMILAL (219/17)", 
    target: "SHELENDRA FC 880", 
    date: "20.01.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "05.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 135, 
    type: "AW", 
    court: "ADJ SDS ", 
    case: "PARAMJEET VGERH (36/23)", 
    target: "SONU KUMAR R/O BHATINDA", 
    date: "19.02.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "05.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 136, 
    type: "AW", 
    court: "ADJ SDS ", 
    case: "SHANKARLAL VGERH (04/24)", 
    target: "DR. KISHAN SIHAG", 
    date: "18.03.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "05.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 137, 
    type: "AW", 
    court: "ADJ SDS ", 
    case: "LALCHAND (111/2021)", 
    target: "RUKMA DEVI SAWAR", 
    date: "11.02.2026", 
    fc: "1058", 
    status: "pending", 
    receipt: "05.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 138, 
    type: "AW", 
    court: "JM SDS ", 
    case: "AMARSINGH (229/13)", 
    target: "CHANDARPAL JHADSAR CHHOTA", 
    date: "12.01.2026", 
    fc: "956", 
    status: "pending", 
    receipt: "06.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 139, 
    type: "AW", 
    court: "ACJM SDS ", 
    case: "BHALDASH (375/2020)", 
    target: "BHALDASH ASPALSAR BARA", 
    date: "21.02.2026", 
    fc: "1010", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 140, 
    type: "AW", 
    court: "ADJ SDS ", 
    case: "DALJEET (04/25)", 
    target: "RAISINGH SI , GOURAV SI", 
    date: "22.01.2026", 
    fc: "173", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 141, 
    type: "AW", 
    court: "JM SDS ", 
    case: "AMARSINGH (229/13)", 
    target: "KUSHLARAM HC", 
    date: "17.01.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 142, 
    type: "AW", 
    court: "JM SDS ", 
    case: "AMARSINGH (229/13)", 
    target: "ARUN CHOUDHARY SI", 
    date: "17.01.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 143, 
    type: "AW", 
    court: "ADJ SDS ", 
    case: "GOPAL VGERH (42/24)", 
    target: "RAJU SINGH HC 98 , KULDEEP FC 1098", 
    date: "17.01.2026", 
    fc: "173", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 144, 
    type: "AW", 
    court: "ADJ SDS ", 
    case: "SHAYAR SINGH (35/25)", 
    target: "SHANTI DEVI,RAJU DEVI,SHUBKARAN", 
    date: "29.01.2026", 
    fc: "173", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 145, 
    type: "AW", 
    court: "ADJ SDS ", 
    case: "JASVEER SINGH (35/2023)", 
    target: "ANIL FC 1178", 
    date: "29.01.2026", 
    fc: "624", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 146, 
    type: "AW", 
    court: "ACJM SDS ", 
    case: "PARMOD (594/20)", 
    target: "PARMOD KUMAR PANDREU TIBBA", 
    date: "21.01.2026", 
    fc: "173", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 147, 
    type: "AW", 
    court: "ADJ SC-ST CHURU ", 
    case: "MULARAM VGERH (118/20)", 
    target: "MAHENDRA BAJIGAR DALLUSAR", 
    date: "22.01.2026", 
    fc: "624", 
    status: "pending", 
    receipt: "13.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 148, 
    type: "AW", 
    court: "ACJM SDS ", 
    case: "RICHHPAL VGERH (695/20)", 
    target: "JAGDEEP URF DIP SINGH ANUPGARH", 
    date: "28.01.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "20.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 149, 
    type: "AW", 
    court: "ACJM SDS ", 
    case: "RICHHPAL VGERH (695/20)", 
    target: "RICHHPAL SINGH URF BABA JAITSAR", 
    date: "28.01.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "20.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 150, 
    type: "AW", 
    court: "ACJM SDS ", 
    case: "RICHHPAL VGERH (695/20)", 
    target: "BHANWARLAL MOTASAR KHUNI", 
    date: "28.01.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "20.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 151, 
    type: "AW", 
    court: "ACJM SDS ", 
    case: "RICHHPAL VGERH (695/20)", 
    target: "BUTA SINGH 12 GB ANUPGARH", 
    date: "28.01.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "20.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 152, 
    type: "AW", 
    court: "ADJ SDS ", 
    case: "DALJEET SINGH (04/25)", 
    target: "RAISINGH SI", 
    date: "22.01.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "21.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 153, 
    type: "AW", 
    court: "ADJ SDS ", 
    case: "VIKASH VGERH (118/21)", 
    target: "SUBHASH CHANDRA SI", 
    date: "17.03.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "21.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 154, 
    type: "AW", 
    court: "JJB COURT CHURU ", 
    case: "RAKESH KUMAR (81/24)", 
    target: "TEJARAM , GOURAV KHIRIYA SI", 
    date: "19.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "21.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 155, 
    type: "AW", 
    court: "ACJM SDS ", 
    case: "AMARSINGH (229/13)", 
    target: "KUSHLARAM HC", 
    date: "31.01.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "21.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 156, 
    type: "AW", 
    court: "ADJ SC-ST CHURU ", 
    case: "TARACHAND (78/24)", 
    target: "SURESH S/O GIRDHARI MALAKSAR", 
    date: "17.02.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 157, 
    type: "AW", 
    court: "ADJ SC-ST CHURU ", 
    case: "ASIF KHAN (203/23)", 
    target: "ASIF KHAN BUKASAR BAS SDS", 
    date: "07.03.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 158, 
    type: "AW", 
    court: "ADJ S ELEC CHURU ", 
    case: "RAJENDRA DUDY (18/23)", 
    target: "RANVEER SINGH UDASAR BHALERI DR", 
    date: "05.02.2026", 
    fc: "772", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 159, 
    type: "AW", 
    court: "ADJ SDS ", 
    case: "ANJOT SINGH (34/24)", 
    target: "BHAWANI SINGH BHOJASAR CHHOTA", 
    date: "28.01.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 160, 
    type: "AW", 
    court: "ADJ SDS ", 
    case: "ANIL (35/22)", 
    target: "SANDIP FC 800, OM JI CI", 
    date: "06.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 161, 
    type: "AW", 
    court: "ADJ SDS ", 
    case: "LALCHAND (09/23)", 
    target: "SUBHASH SI", 
    date: "10.03.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 162, 
    type: "AW", 
    court: "ADJ SDS ", 
    case: "DHARMINDER SINGH (37/24)", 
    target: "DHARMINDER SINGH FARIDKHERA", 
    date: "19.03.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 163, 
    type: "AW", 
    court: "ADJ SDS ", 
    case: "RAMSWARUP (154/19)", 
    target: "MALKIYAT SI", 
    date: "25.03.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 164, 
    type: "AW", 
    court: "ADJ SDS ", 
    case: "HARPREET SINGH (65/22)", 
    target: "HARPREET SINGH SABHRAN", 
    date: "24.03.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 165, 
    type: "AW", 
    court: "ADJ SDS ", 
    case: "HARPREET SINGH (65/22)", 
    target: "JARNEL SINGH SARAN BALTOHA", 
    date: "24.03.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 166, 
    type: "AW", 
    court: "JM SDS ", 
    case: "MAYANK VGERH (676/22)", 
    target: "MAYANK GODHUWALI DHANI", 
    date: "06.02.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 167, 
    type: "AW", 
    court: "JM SDS ", 
    case: "MAYANK VGERH (676/22)", 
    target: "LICHHIRAM KELNIYA", 
    date: "06.02.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 168, 
    type: "AW", 
    court: "JM SDS ", 
    case: "MAYANK VGERH (676/22)", 
    target: "AJAY KELNIYA", 
    date: "06.02.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 169, 
    type: "AW", 
    court: "JM SDS ", 
    case: "SHANKAR (700/2015)", 
    target: "MANGAL SINGH MOJUKHERA", 
    date: "07.02.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "24.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 170, 
    type: "AW", 
    court: "ADJ SDS ", 
    case: "DALJEET (04/25)", 
    target: "RAISINGH SI , GOURAV SI", 
    date: "12.02.2026", 
    fc: "Fc", 
    status: "pending", 
    receipt: "28.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 171, 
    type: "AW", 
    court: "ACJM SDS ", 
    case: "SAMANDAR SINGH(204/17)", 
    target: "SAMANDAR SINGH JASASAR", 
    date: "11.02.2026", 
    fc: "772", 
    status: "pending", 
    receipt: "28.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 172, 
    type: "AW", 
    court: "JM SDS ", 
    case: "PRAVIN ETC (416/2025)", 
    target: "MALARAM RO BIRAWA BARMER", 
    date: "12.03.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "30.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 173, 
    type: "AW", 
    court: "JM SDS ", 
    case: "RAJIRAM (04/2019)", 
    target: "BHIKHARAM AMRASAR", 
    date: "27.03.2026", 
    fc: "772", 
    status: "pending", 
    receipt: "30.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 174, 
    type: "AW", 
    court: "JM SDS ", 
    case: "RAJIRAM (04/2019)", 
    target: "IMILAL AMRASAR", 
    date: "27.03.2026", 
    fc: "772", 
    status: "pending", 
    receipt: "30.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 175, 
    type: "AW", 
    court: "JM SDS ", 
    case: "RAKESH (884/2023)", 
    target: "RAKESH UDSAR LODERA SDS", 
    date: "12.03.2026", 
    fc: "772", 
    status: "pending", 
    receipt: "30.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 176, 
    type: "AW", 
    court: "JM SDS ", 
    case: "BHAGIRATH NATH (374/2018)", 
    target: "RAJIV ROYAL SI", 
    date: "09.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "30.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 177, 
    type: "AW", 
    court: "JM SDS ", 
    case: "AMANPREET (421/2019)", 
    target: "YAKUB KHAN BHADRA", 
    date: "24.03.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "30.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 178, 
    type: "AW", 
    court: "JM SDS ", 
    case: "OMPRAKASH (436/2018)", 
    target: "BIMLA DEVI DALLUSAR", 
    date: "17.02.2026", 
    fc: "624", 
    status: "pending", 
    receipt: "30.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 179, 
    type: "AW", 
    court: "JM SDS ", 
    case: "OMPRAKASH (436/2018)", 
    target: "MIRA DEVI DALLUSAR", 
    date: "17.02.2026", 
    fc: "624", 
    status: "pending", 
    receipt: "30.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 180, 
    type: "AW", 
    court: "JM SDS ", 
    case: "KALURAM (577/2016)", 
    target: "HEMRAJ HC 91", 
    date: "23.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "30.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 181, 
    type: "AW", 
    court: "JM SDS ", 
    case: "KALURAM (577/2016)", 
    target: "ASHOK BISHNOI CI", 
    date: "23.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "30.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 182, 
    type: "AW", 
    court: "JM SDS ", 
    case: "MOHANRAM (394/2018)", 
    target: "SUBHASH FC 1036", 
    date: "07.03.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "30.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 183, 
    type: "AW", 
    court: "JM SDS ", 
    case: "MOHANRAM (394/2018)", 
    target: "RAMKISHAN ASI", 
    date: "07.03.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "30.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 184, 
    type: "AW", 
    court: "JM SDS ", 
    case: "MOHANRAM (394/2018)", 
    target: "SURESHPAL FC 687", 
    date: "07.03.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "30.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 185, 
    type: "AW", 
    court: "JM SDS ", 
    case: "MOHANRAM (394/2018)", 
    target: "SUBHASH FC 403", 
    date: "07.03.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "30.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 186, 
    type: "AW", 
    court: "JM SDS ", 
    case: "NANURAM (867//2023)", 
    target: "NANURAM URF DARA RO 1TKW", 
    date: "13.03.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "30.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 187, 
    type: "AW", 
    court: "ADJ SC-ST CHURU ", 
    case: "UMMED SINGH (38/2021)", 
    target: "LALCHAND RO JAITSISAR", 
    date: "04.04.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "30.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 188, 
    type: "AW", 
    court: "ADJ SC-ST CHURU ", 
    case: "UMMED SINGH (38/2021)", 
    target: "SUMITRA DEVI RO JAITSISAR", 
    date: "04.04.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "30.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 189, 
    type: "AW", 
    court: "JM SDS ", 
    case: "BHADARRAM (804/2021)", 
    target: "BHADARRAM URF BHADAR RO SHIMLA", 
    date: "12.03.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "30.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 190, 
    type: "AW", 
    court: "ADJ SDS ", 
    case: "SHAYAR SINGH (35/25)", 
    target: "SHANTI DEVI, RAJU, SHUBHKARAN", 
    date: "12.03.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 191, 
    type: "AW", 
    court: "ADJ SDS ", 
    case: "JASVIR ETC (35/23)", 
    target: "ANIL FC 1178", 
    date: "19.02.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 192, 
    type: "AW", 
    court: "ADJ SC-ST CHURU ", 
    case: "CHHOTURAM (114/2024)", 
    target: "SANTLAL RO SHYORANI", 
    date: "06.04.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 193, 
    type: "AW", 
    court: "JM SDS ", 
    case: "TIRTH SINGH (461/2018)", 
    target: "OMPRAKASH HC 146", 
    date: "19.02.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 194, 
    type: "AW", 
    court: "JM SDS ", 
    case: "TIRTH SINGH (461/2018)", 
    target: "SHANKARLAL RO SADASAR", 
    date: "19.02.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 195, 
    type: "AW", 
    court: "JM SDS ", 
    case: "NETRAM (376/2016)", 
    target: "SUNIL KUMAR SI SGNR", 
    date: "04.03.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 196, 
    type: "AW", 
    court: "JM SDS ", 
    case: "NETRAM (376/2016)", 
    target: "ABHISHEK FC 899", 
    date: "04.03.2026", 
    fc: "487", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 197, 
    type: "AW", 
    court: "JM SDS ", 
    case: "NETRAM (376/2016)", 
    target: "SANDEEP KUMAR FC 800", 
    date: "04.03.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 198, 
    type: "AW", 
    court: "JM SDS ", 
    case: "OMGAR VS HEMRAJ 432/12", 
    target: "HEMRAJ RO RATNADESAR", 
    date: "11.02.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "05.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 199, 
    type: "AW", 
    court: "JM SDS ", 
    case: "SITARAM (347/2024)", 
    target: "SITARAM RO BIKANER", 
    date: "09.03.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "06.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 200, 
    type: "AW", 
    court: "ADJ S ELEC CHURU ", 
    case: "KALURAM (154/24)", 
    target: "KALURAM RO RAMSISAR", 
    date: "16.03.2026", 
    fc: "1024", 
    status: "pending", 
    receipt: "06.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 201, 
    type: "AW", 
    court: "ADJ SDS ", 
    case: "GURCHARAN (46/2022)", 
    target: "GURCHARAN SINGH RO BHATINDA", 
    date: "21.04.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "06.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 202, 
    type: "AW", 
    court: "ADJ SDS ", 
    case: "GOPALLAL (42/24)", 
    target: "HARENDAR FC 735, HC 58, FC 1178", 
    date: "18.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "06.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 203, 
    type: "AW", 
    court: "ADJ SDS ", 
    case: "KAMAL KISHOR (32/2024)", 
    target: "KRISHAN KUMAR FC 338", 
    date: "16.04.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "08.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 204, 
    type: "AW", 
    court: "JM SDS ", 
    case: "KAMLESH ETC (561/2024)", 
    target: "VIKASH KUMAR RO RATUSAR", 
    date: "25.03.2026", 
    fc: "1178", 
    status: "pending", 
    receipt: "08.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 205, 
    type: "NOTICE", 
    court: "SDM SARDARSHAHAR ", 
    case: "126,135(3) BNSS", 
    target: "RAMPRATAP,GURMIT,MANPRIT,MANJIT", 
    date: "08.01.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "01.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 206, 
    type: "NOTICE", 
    court: "DJ COURT CHURU ", 
    case: "SONU (46/24)", 
    target: "DOULATRAM HC 94", 
    date: "23.01.2026", 
    fc: "624", 
    status: "pending", 
    receipt: "01.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 207, 
    type: "NOTICE", 
    court: "JM SDS ", 
    case: "INDRA DEVI (344/25)", 
    target: "INDRA DEVI W/O RAJURAM RANASAR", 
    date: "29.01.2026", 
    fc: "487", 
    status: "pending", 
    receipt: "05.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 208, 
    type: "NOTICE", 
    court: "JM SDS ", 
    case: "NEEMARAM 9520/25)", 
    target: "NEEMARAM R/O KHUIYAN", 
    date: "17.01.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "05.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 209, 
    type: "NOTICE", 
    court: "ACJM SDS ", 
    case: "BRIJLAL VGERH (190/170", 
    target: "MULARAM, RAJVIR, BALVIR", 
    date: "29.01.2026", 
    fc: "487", 
    status: "pending", 
    receipt: "05.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 210, 
    type: "NOTICE", 
    court: "ADJ SDS ", 
    case: "BHAWANI SINGH (50/2015)", 
    target: "H NOTICE MANOJ KUMAR BUKANSAR", 
    date: "11.03.2026", 
    fc: "L", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 211, 
    type: "NOTICE", 
    court: "ACJM SDS ", 
    case: "NARENDRA VGERH (479/20)", 
    target: "RAMESH HC 118, FC 1098", 
    date: "20.01.2026", 
    fc: "173", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 212, 
    type: "NOTICE", 
    court: "JM SDS ", 
    case: "IRSHAD VGERH (539/18)", 
    target: "HC 2050, KUNAN FC 665, PATMAL FC 745", 
    date: "13.02.2026", 
    fc: "173", 
    status: "pending", 
    receipt: "12.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 213, 
    type: "NOTICE", 
    court: "DJ COURT CHURU ", 
    case: "RAJENDRA DUDY (18/2023)", 
    target: "MANISH FC 1058", 
    date: "29.01.2026", 
    fc: "624", 
    status: "pending", 
    receipt: "20.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 214, 
    type: "NOTICE", 
    court: "DJ COURT CHURU ", 
    case: "RAJENDRA DUDY (18/2023)", 
    target: "MANFUL R/O BAKHUSAR MAHAJAN", 
    date: "29.01.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "20.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 215, 
    type: "NOTICE", 
    court: "DJ COURT CHURU ", 
    case: "RAJENDRA DUDY (18/2023)", 
    target: "SUNIL FC 1276", 
    date: "29.01.2026", 
    fc: "624", 
    status: "pending", 
    receipt: "20.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 216, 
    type: "NOTICE", 
    court: "JJB COURT CHURU ", 
    case: "RAKESH KUMAR (81/24)", 
    target: "RAJENDRA, FC 314, HC 94 , RAISINGH SI", 
    date: "19.02.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "20.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 217, 
    type: "NOTICE", 
    court: "JM SDS (BHARAN P) ", 
    case: "SILOCHANA (537/25)", 
    target: "MANISH URF MANSARAM MANDAWA", 
    date: "28.01.2026", 
    fc: "1302", 
    status: "pending", 
    receipt: "20.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 218, 
    type: "NOTICE", 
    court: "JM SDS (BHARAN P) ", 
    case: "SILOCHANA (538/25)", 
    target: "MANISH URF MANSARAM MANDAWA", 
    date: "28.01.2026", 
    fc: "1302", 
    status: "pending", 
    receipt: "20.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 219, 
    type: "NOTICE", 
    court: "ACJM SDS ", 
    case: "MUNTAF ALI (01/2014)", 
    target: "DIPAK, HANUMANDAS HC , DIPAK", 
    date: "03.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "23.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 220, 
    type: "NOTICE", 
    court: "JM SDS (BHARAN P) ", 
    case: "ANITA VS MOTIRAM (473/25)", 
    target: "MOTIRAM RO BHOJASAR", 
    date: "05.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "23.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 221, 
    type: "NOTICE", 
    court: "JM SDS (BHARAN P) ", 
    case: "ANITA VS MOTIRAM (473/25)", 
    target: "MOTIRAM RO BHOJASAR", 
    date: "05.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "23.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 222, 
    type: "NOTICE", 
    court: "DJ COURT CHURU ", 
    case: "RAJENDRA DUDY (18/2023)", 
    target: "SUBHASH SI", 
    date: "05.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "23.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 223, 
    type: "NOTICE", 
    court: "DJ COURT CHURU ", 
    case: "RAJENDRA DUDY (18/2023)", 
    target: "MOHANLAL ASI", 
    date: "05.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "23.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 224, 
    type: "NOTICE", 
    court: "DJ COURT CHURU ", 
    case: "RAJENDRA DUDY (18/2023)", 
    target: "DAMODAR SINGH RO SATYUN", 
    date: "05.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "23.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 225, 
    type: "NOTICE", 
    court: "JM SDS ", 
    case: "SHERARAM (267/2019)", 
    target: "RUKMANI ,SURJA ,DEVILAL", 
    date: "05.02.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "23.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 226, 
    type: "NOTICE", 
    court: "JM SDS ", 
    case: "SRICHAND (180/2024)", 
    target: "TARAMANI AND 3 OTHRS , GOURAV SI", 
    date: "10.02.2026", 
    fc: "1302", 
    status: "pending", 
    receipt: "23.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 227, 
    type: "NOTICE", 
    court: "ACJM SDS ", 
    case: "SHANKAR GIR (408/20)", 
    target: "YADRAM RO BHAOJSAR", 
    date: "11.02.2026", 
    fc: "478", 
    status: "pending", 
    receipt: "23.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 228, 
    type: "NOTICE", 
    court: "JJB CHURU ", 
    case: "MUKESH KUMAR (57/2025)", 
    target: "DHANNU, DR CHC ,FC 487, LFC253,HC 94", 
    date: "18.02.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "23.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 229, 
    type: "NOTICE", 
    court: "ACJM SDS ", 
    case: "GURDEEP (773/2017)", 
    target: "JAISINGH, PARAMJIT, RAMESH HC 118", 
    date: "20.02.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "23.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 230, 
    type: "NOTICE", 
    court: "JM SDS ", 
    case: "GOPIRAM ETC (698/2019)", 
    target: "MANIRAM RO RATUSAR", 
    date: "21.03.2026", 
    fc: "1178", 
    status: "pending", 
    receipt: "23.01.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 231, 
    type: "NOTICE", 
    court: "JM SDS ( HETUK N) ", 
    case: "KOUSHLYA VS MANGILAL 69", 
    target: "MANGILAL RO RAJAS", 
    date: "19.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 232, 
    type: "NOTICE", 
    court: "JM SDS ( HETUK N) ", 
    case: "KOUSHLYA VS MANGILAL 68", 
    target: "MANGILAL RO RAJAS", 
    date: "19.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 233, 
    type: "NOTICE", 
    court: "JM SDS ", 
    case: "RAMSINGH VS NIMA (520/25)", 
    target: "NIMARAM RO KHUIYAN", 
    date: "21.02.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 234, 
    type: "NOTICE", 
    court: "ACJM SDS ", 
    case: "CHIMANDAS (401/18)", 
    target: "HC 69, FC 258, RAJIV SI", 
    date: "18.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 235, 
    type: "NOTICE", 
    court: "ACJM SDS ", 
    case: "RAMLAL (683/17)", 
    target: "FC 258, FC 1036", 
    date: "20.02.2026", 
    fc: "192", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 236, 
    type: "NOTICE", 
    court: "ACJM SDS ", 
    case: "BRIJLAL (190/2017)", 
    target: "MULARAM, RANVIR, BALVIR RANASAR", 
    date: "10.03.2026", 
    fc: "487", 
    status: "pending", 
    receipt: "02.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 237, 
    type: "NOTICE", 
    court: "JM SDS ( HETUK N) ", 
    case: "SUSMA VS LEKH (464/25)", 
    target: "LEKHRAM RO BHANIPURA", 
    date: "25.02.2026", 
    fc: "1302", 
    status: "pending", 
    receipt: "06.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 238, 
    type: "NOTICE", 
    court: "JM SDS ( HETUK N) ", 
    case: "SUSMA VS LEKH (465/25)", 
    target: "LEKHRAM RO BHANIPURA", 
    date: "25.02.2026", 
    fc: "1302", 
    status: "pending", 
    receipt: "06.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 239, 
    type: "NOTICE", 
    court: "JM SDS ", 
    case: "MONIKA DEVI (343/2025)", 
    target: "MONIKA DEVI RO BILYUBAS RAMPURA", 
    date: "25.02.2026", 
    fc: "772", 
    status: "pending", 
    receipt: "06.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 240, 
    type: "NOTICE", 
    court: "JM SDS NIA ACT ", 
    case: "HARIRAM VS MANGE(503/25)", 
    target: "MANGERAM RO MUNSRI BHADRA", 
    date: "25.02.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "06.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 241, 
    type: "NOTICE", 
    court: "JM SDS NIA ACT ", 
    case: "BHAGA VS KELASH (622/25)", 
    target: "KELASH RO RANSISAR", 
    date: "12.03.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "06.02.2026", 
    notes: "",
    imageUrl: null
  },
  { 
    id: 242, 
    type: "NOTICE", 
    court: "JM SDS ", 
    case: "SHERARAM (267/2019)", 
    target: "RUKMANI ,SURJA ,DEVILAL", 
    date: "27.04.2026", 
    fc: "1145", 
    status: "pending", 
    receipt: "09.02.2026", 
    notes: "",
    imageUrl: null
  },
];

  const getTodayDate = () => new Date();
  const [TODAY, setTODAY] = useState(getTodayDate());

  useEffect(() => {
    const interval = setInterval(() => setTODAY(getTodayDate()), 60000);
    return () => clearInterval(interval);
  }, []);
  
  const parseDate = (dateStr) => {
    const [d, m, y] = dateStr.split('.').map(Number);
    return new Date(y, m - 1, d);
  };

  const formatDate = (date) => {
    const d = date.getDate().toString().padStart(2, '0');
    const m = (date.getMonth() + 1).toString().padStart(2, '0');
    const y = date.getFullYear();
    return `${d}.${m}.${y}`;
  };

  useEffect(() => {
    const savedStaff = JSON.parse(localStorage.getItem("bhanipura_staff") || "null");
    setStaffList(savedStaff && Object.keys(savedStaff).length > 0 ? savedStaff : INITIAL_STAFF);
    if (!savedStaff) localStorage.setItem("bhanipura_staff", JSON.stringify(INITIAL_STAFF));

    const savedWarrants = JSON.parse(localStorage.getItem("bhanipura_warrants_v4") || "null");
    if (savedWarrants && savedWarrants.length > 0) {
      setWarrants(savedWarrants);
    } else {
      setWarrants(INITIAL_WARRANTS);
      localStorage.setItem("bhanipura_warrants_v4", JSON.stringify(INITIAL_WARRANTS));
    }
  }, []);

  const getPriority = (w) => {
    const hearingDate = parseDate(w.date);
    const daysDiff = Math.floor((hearingDate - TODAY) / (1000*60*60*24));
    if (w.status !== 'pending') return 100;
    if (hearingDate < TODAY) return 1;
    if (daysDiff === 0) return 2;
    if (daysDiff === 1) return 3;
    if (daysDiff <= 7) return 4;
    return 5;
  };

  const updateStatus = (id, status) => {
    setWarrants(prev => {
      const updated = prev.map(w => w.id === id ? {...w, status, updated: Date.now()} : w);
      localStorage.setItem("bhanipura_warrants_v4", JSON.stringify(updated));
      return updated;
    });
  };

  const updateWarrantNotes = (id, notes) => {
    setWarrants(prev => {
      const updated = prev.map(w => w.id === id ? {...w, notes} : w);
      localStorage.setItem("bhanipura_warrants_v4", JSON.stringify(updated));
      return updated;
    });
  };

  const reassignWarrantToFC = (warrantId, newFC) => {
    setWarrants(prev => {
      const updated = prev.map(w => w.id === warrantId ? {...w, fc: newFC, reassigned: Date.now(), previousFC: w.fc} : w);
      localStorage.setItem("bhanipura_warrants_v4", JSON.stringify(updated));
      return updated;
    });
    setReassignWarrant(null);
    alert(`✅ वारंट FC ${newFC} को transfer हो गया!`);
  };

  const uploadWarrantImage = (warrantId, file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setWarrants(prev => {
        const updated = prev.map(w => w.id === warrantId ? {...w, imageUrl: e.target.result} : w);
        localStorage.setItem("bhanipura_warrants_v4", JSON.stringify(updated));
        return updated;
      });
      alert("✅ वारंट इमेज upload हो गई!");
    };
    reader.readAsDataURL(file);
  };

  const saveStaff = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const updatedStaff = {...staffList, [formData.get('fc')]: { name: formData.get('name'), phone: formData.get('phone') }};
    setStaffList(updatedStaff);
    localStorage.setItem("bhanipura_staff", JSON.stringify(updatedStaff));
    setShowStaffForm(false);
    setEditingStaff(null);
    alert(`✅ Staff saved!`);
  };

  const deleteStaff = (fc) => {
    if (!confirm(`❌ Delete FC ${fc}?`)) return;
    const updated = {...staffList};
    delete updated[fc];
    setStaffList(updated);
    localStorage.setItem("bhanipura_staff", JSON.stringify(updated));
  };

  const filteredData = warrants
    .filter(w => filterStatus === "all" || w.status === filterStatus)
    .filter(w => !searchTerm || 
      w.fc.includes(searchTerm) || 
      staffList[w.fc]?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      w.case?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      w.target?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      w.court?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(w => !selectedStaff || w.fc === selectedStaff)
    .sort((a,b) => getPriority(a) - getPriority(b) || parseDate(a.date) - parseDate(b.date));

  const calculateStats = () => {
    return {
      total: warrants.length,
      bw: warrants.filter(w => w.type === "BW").length,
      aw: warrants.filter(w => w.type === "AW").length,
      notice: warrants.filter(w => w.type === "NOTICE").length,
      pending: warrants.filter(w => w.status === "pending").length,
      served: warrants.filter(w => w.status === "served").length,
      expired: warrants.filter(w => parseDate(w.date) < TODAY && w.status === "pending").length,
      today: warrants.filter(w => parseDate(w.date).toDateString() === TODAY.toDateString() && w.status === "pending").length,
      urgent: warrants.filter(w => {
        const daysDiff = Math.floor((parseDate(w.date) - TODAY) / (1000*60*60*24));
        return w.status === "pending" && (daysDiff <= 1 || parseDate(w.date) < TODAY);
      }).length
    };
  };

  useEffect(() => {
    setStats(calculateStats());
  }, [warrants, TODAY]);

  const sendWhatsApp = (w) => {
    const staff = staffList[w.fc];
    if (!staff) return alert("❌ FC not found!");
    const hearingDate = parseDate(w.date);
    const daysDiff = Math.floor((hearingDate - TODAY) / (1000*60*60*24));
    const urgency = daysDiff <= 1 || hearingDate < TODAY ? "🚨 URGENT - " : "";
    const msg = `${urgency}*पुलिस थाना भानीपुरा*\n\n📋 ${w.case}\n🏛️ ${w.court}\n👥 ${w.target}\n📅 ${w.date}\n📥 ${w.receipt}\n👮 FC ${w.fc} - ${staff.name}\n\n✍️ रमेश गोदारा`;
    window.open(`https://wa.me/${staff.phone.replace(/[^0-9]/g,'')}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const addNewWarrant = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newWarrant = {
      id: Date.now(),
      type: formData.get('type'),
      court: formData.get('court'),
      case: formData.get('case'),
      target: formData.get('target'),
      date: formData.get('date').split('-').reverse().join('.'),
      fc: formData.get('fc'),
      status: 'pending',
      receipt: formatDate(TODAY),
      notes: formData.get('notes') || "",
      imageUrl: null
    };
    setWarrants(prev => {
      const updated = [...prev, newWarrant];
      localStorage.setItem("bhanipura_warrants_v4", JSON.stringify(updated));
      return updated;
    });
    setShowForm(false);
  };

  const deleteWarrant = (id) => {
    if (!confirm("❌ Delete warrant?")) return;
    setWarrants(prev => {
      const updated = prev.filter(w => w.id !== id);
      localStorage.setItem("bhanipura_warrants_v4", JSON.stringify(updated));
      return updated;
    });
  };

  const S = {
    card: {background: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)'},
    input: {width: '100%', padding: '12px', border: '2px solid #e2e8f0', borderRadius: '8px', fontSize: '1rem', marginBottom: '15px'},
    btn: {padding: '12px 24px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '1rem'}
  };

  return (
    <div style={{fontFamily: 'system-ui', padding: '20px', maxWidth: '1400px', margin: '0 auto', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: '100vh'}}>
      
      <header style={{...S.card, marginBottom: '20px', position: 'relative'}}>
        <div style={{textAlign: 'center'}}>
          <h1 style={{fontSize: '2.5rem', color: '#2d3748', margin: '0 0 10px 0'}}>👮 पुलिस थाना भानीपुरा</h1>
          <h2 style={{fontSize: '1.5rem', color: '#4a5568', margin: 0}}>कोर्ट वारंट रजिस्टर 2026</h2>
        </div>
        <div style={{position: 'absolute', top: '20px', right: '30px'}}>
          <div style={{fontSize: '1.2rem', fontWeight: '600'}}>✍️ रमेश गोदारा</div>
          <div style={{fontSize: '0.9rem', color: '#718096', marginTop: '5px'}}>📅 आज: {formatDate(TODAY)}</div>
        </div>
      </header>

      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px', marginBottom: '20px'}}>
        {[
          {label: 'कुल', value: stats.total, color: '#3182ce', icon: '📊'},
          {label: 'BW', value: stats.bw, color: '#38a169', icon: '📄'},
          {label: 'AW', value: stats.aw, color: '#e53e3e', icon: '🚔'},
          {label: 'सम्मन', value: stats.notice, color: '#805ad5', icon: '📮'},
          {label: '🚨 तत्काल', value: stats.urgent, color: '#d69e2e', icon: '⚡'},
          {label: 'Pending', value: stats.pending, color: '#dd6b20', icon: '⏳'}
        ].map((stat, i) => (
          <div key={i} style={{...S.card, textAlign: 'center', borderTop: `4px solid ${stat.color}`}}>
            <div style={{fontSize: '2rem'}}>{stat.icon}</div>
            <div style={{fontSize: '2rem', fontWeight: 'bold', color: stat.color}}>{stat.value || 0}</div>
            <div style={{fontSize: '0.9rem', color: '#718096'}}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div style={{...S.card, marginBottom: '20px'}}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '15px'}}>
          <input style={S.input} placeholder="🔍 सर्च..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          <select style={S.input} value={selectedStaff} onChange={(e) => setSelectedStaff(e.target.value)}>
            <option value="">👮 सभी ({Object.keys(staffList).length})</option>
            {Object.entries(staffList).sort((a,b) => a[1].name.localeCompare(b[1].name)).map(([fc, info]) => (
              <option key={fc} value={fc}>FC {fc} - {info.name}</option>
            ))}
          </select>
          <select style={S.input} value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="all">सभी</option>
            <option value="pending">⏳ Pending</option>
            <option value="served">✅ Served</option>
            <option value="failed">❌ Failed</option>
            <option value="court_sent">🏛️ Court</option>
          </select>
        </div>
        <div style={{display: 'flex', gap: '10px', flexWrap: 'wrap'}}>
          <button style={{...S.btn, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white'}} onClick={() => setShowForm(true)}>➕ नया</button>
          <button style={{...S.btn, background: '#805ad5', color: 'white'}} onClick={() => setShowStaffForm(true)}>👮 Staff</button>
        </div>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px'}}>
        {filteredData.map(w => {
          const hearingDate = parseDate(w.date);
          const daysDiff = Math.floor((hearingDate - TODAY) / (1000*60*60*24));
          const isExpired = hearingDate < TODAY && w.status === 'pending';
          const isToday = hearingDate.toDateString() === TODAY.toDateString();
          const isUrgent = (daysDiff <= 1 || isExpired) && w.status === 'pending';
          let borderColor = isExpired ? '#fc8181' : isToday ? '#f6ad55' : isUrgent ? '#f6ad55' : '#e2e8f0';
          let bg = isExpired ? 'linear-gradient(135deg, #fff5f5 0%, #fed7d7 100%)' : isToday ? 'linear-gradient(135deg, #fffaf0 0%, #feebc8 100%)' : 'white';
          const currentStaff = staffList[w.fc];

          return (
            <div key={w.id} style={{...S.card, background: bg, border: `3px solid ${borderColor}`}}>
              <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '15px'}}>
                <div>
                  <h3 style={{margin: '0 0 8px 0', fontSize: '1.1rem'}}>{w.case}</h3>
                  <span style={{padding: '4px 12px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '600', background: w.type === 'BW' ? '#c6f6d5' : w.type === 'AW' ? '#fed7d7' : '#e9d8fd', color: w.type === 'BW' ? '#22543d' : '#742a2a'}}>{w.type}</span>
                </div>
                <div style={{textAlign: 'right'}}>
                  <div style={{fontWeight: '600', color: currentStaff ? '#2d3748' : '#e53e3e'}}>FC {w.fc}</div>
                  <div style={{fontSize: '0.75rem', color: currentStaff ? '#718096' : '#e53e3e'}}>{currentStaff?.name || '❌ Unknown'}</div>
                  {w.previousFC && <div style={{fontSize: '0.7rem', color: '#a0aec0'}}>(पहले: {w.previousFC})</div>}
                </div>
              </div>

              {w.imageUrl && <img src={w.imageUrl} alt="Warrant" style={{width: '100%', borderRadius: '8px', marginBottom: '15px', cursor: 'pointer'}} onClick={() => window.open(w.imageUrl, '_blank')} />}

              <div style={{fontSize: '0.9rem', lineHeight: '1.8', marginBottom: '15px'}}>
                <div><strong>🏛️</strong> {w.court}</div>
                <div><strong>👥</strong> {w.target}</div>
                <div><strong>📥</strong> {w.receipt}</div>
              </div>

              <div style={{padding: '12px', borderRadius: '8px', background: isExpired ? '#fed7d7' : '#edf2f7', marginBottom: '15px', display: 'flex', justifyContent: 'space-between'}}>
                <div style={{fontWeight: '600'}}>🗓️ {w.date}</div>
                <div style={{fontWeight: '600', color: isExpired ? '#c53030' : '#4a5568'}}>
                  {isExpired ? '⏰ EXPIRED' : isToday ? '🚨 आज' : daysDiff === 1 ? '⚠️ कल' : daysDiff <= 7 ? `${daysDiff} दिन` : 'बाद में'}
                </div>
              </div>

              <div style={{display: 'flex', gap: '8px', marginBottom: '12px'}}>
                {[{s: 'pending', l: '⏳', c: '#ed8936'}, {s: 'served', l: '✅', c: '#38a169'}, {s: 'court_sent', l: '🏛️', c: '#3182ce'}, {s: 'failed', l: '❌', c: '#e53e3e'}].map(b => (
                  <button key={b.s} style={{flex: 1, padding: '8px', border: `2px solid ${b.c}`, background: w.status === b.s ? b.c : 'white', color: w.status === b.s ? 'white' : b.c, borderRadius: '6px', cursor: 'pointer', fontWeight: '600'}} onClick={() => updateStatus(w.id, b.s)}>{b.l}</button>
                ))}
              </div>

              <textarea style={{...S.input, minHeight: '60px', resize: 'vertical'}} placeholder="📝 नोट्स..." value={w.notes || ''} onChange={(e) => updateWarrantNotes(w.id, e.target.value)} />

              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '8px'}}>
                <button style={{padding: '10px', background: '#25D366', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600'}} onClick={() => sendWhatsApp(w)}>📱 WhatsApp</button>
                <button style={{padding: '10px', background: '#805ad5', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600'}} onClick={() => setReassignWarrant(w)}>🔄 Reassign</button>
                <label style={{padding: '10px', background: '#3182ce', color: 'white', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  📸 Image
                  <input type="file" accept="image/*" style={{display: 'none'}} onChange={(e) => e.target.files[0] && uploadWarrantImage(w.id, e.target.files[0])} />
                </label>
                <button style={{padding: '10px', background: '#e53e3e', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600'}} onClick={() => deleteWarrant(w.id)}>🗑️</button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredData.length === 0 && (
        <div style={{...S.card, textAlign: 'center', padding: '60px'}}>
          <div style={{fontSize: '4rem', marginBottom: '20px'}}>📭</div>
          <h3 style={{fontSize: '1.5rem', marginBottom: '10px'}}>कोई वारंट नहीं मिला</h3>
        </div>
      )}

      {showForm && (
        <div style={{position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px'}}>
          <div style={{...S.card, maxWidth: '500px', width: '100%', maxHeight: '90vh', overflow: 'auto'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '20px'}}>
              <h3 style={{margin: 0}}>➕ नया वारंट</h3>
              <button style={{background: 'none', border: 'none', fontSize: '2rem', cursor: 'pointer'}} onClick={() => setShowForm(false)}>×</button>
            </div>
            <form onSubmit={addNewWarrant}>
              <select name="type" required style={S.input}><option value="">Type</option><option value="BW">BW</option><option value="AW">AW</option><option value="NOTICE">NOTICE</option></select>
              <input name="court" required placeholder="कोर्ट" style={S.input} />
              <input name="case" required placeholder="केस" style={S.input} />
              <input name="target" required placeholder="वारंटी" style={S.input} />
              <input name="date" type="date" required style={S.input} />
              <select name="fc" required style={S.input}><option value="">FC</option>{Object.entries(staffList).sort((a,b) => a[1].name.localeCompare(b[1].name)).map(([fc, info]) => <option key={fc} value={fc}>FC {fc} - {info.name}</option>)}</select>
              <textarea name="notes" placeholder="नोट्स" style={{...S.input, minHeight: '80px'}} />
              <div style={{display: 'flex', gap: '10px'}}>
                <button type="submit" style={{flex: 1, padding: '14px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600'}}>✅ Save</button>
                <button type="button" onClick={() => setShowForm(false)} style={{flex: 1, padding: '14px', background: '#e2e8f0', color: '#2d3748', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600'}}>❌ Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showStaffForm && (
        <div style={{position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px'}}>
          <div style={{...S.card, maxWidth: '600px', width: '100%', maxHeight: '90vh', overflow: 'auto'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '20px'}}>
              <h3 style={{margin: 0}}>👮 Staff Management</h3>
              <button style={{background: 'none', border: 'none', fontSize: '2rem', cursor: 'pointer'}} onClick={() => {setShowStaffForm(false); setEditingStaff(null);}}>×</button>
            </div>
            <div style={{marginBottom: '30px', maxHeight: '300px', overflow: 'auto'}}>
              {Object.entries(staffList).sort((a,b) => a[0].localeCompare(b[0])).map(([fc, info]) => (
                <div key={fc} style={{display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#f7fafc', marginBottom: '8px', borderRadius: '8px'}}>
                  <div><div style={{fontWeight: '600'}}>FC {fc} - {info.name}</div><div style={{fontSize: '0.85rem', color: '#718096'}}>{info.phone}</div></div>
                  <div style={{display: 'flex', gap: '8px'}}>
                    <button style={{padding: '6px 12px', background: '#3182ce', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer'}} onClick={() => setEditingStaff({fc, ...info})}>✏️</button>
                    <button style={{padding: '6px 12px', background: '#e53e3e', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer'}} onClick={() => deleteStaff(fc)}>🗑️</button>
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={saveStaff}>
              <h4>{editingStaff ? 'Edit' : 'Add'} Staff</h4>
              <input name="fc" required placeholder="FC" defaultValue={editingStaff?.fc} readOnly={!!editingStaff} style={S.input} />
              <input name="name" required placeholder="Name" defaultValue={editingStaff?.name} style={S.input} />
              <input name="phone" required placeholder="Phone" defaultValue={editingStaff?.phone} style={S.input} />
              <div style={{display: 'flex', gap: '10px'}}>
                <button type="submit" style={{flex: 1, padding: '14px', background: '#38a169', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600'}}>✅ Save</button>
                {editingStaff && <button type="button" onClick={() => setEditingStaff(null)} style={{flex: 1, padding: '14px', background: '#e2e8f0', color: '#2d3748', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600'}}>Cancel</button>}
              </div>
            </form>
          </div>
        </div>
      )}

      {reassignWarrant && (
        <div style={{position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000}}>
          <div style={{...S.card, maxWidth: '400px', width: '100%'}}>
            <h3 style={{marginBottom: '20px'}}>🔄 Reassign Warrant</h3>
            <p style={{marginBottom: '20px', color: '#718096'}}>केस: <strong>{reassignWarrant.case}</strong><br/>Current: <strong>FC {reassignWarrant.fc}</strong></p>
            <select style={S.input} onChange={(e) => e.target.value && reassignWarrantToFC(reassignWarrant.id, e.target.value)}>
              <option value="">Select FC</option>
              {Object.entries(staffList).filter(([fc]) => fc !== reassignWarrant.fc).sort((a,b) => a[1].name.localeCompare(b[1].name)).map(([fc, info]) => <option key={fc} value={fc}>FC {fc} - {info.name}</option>)}
            </select>
            <button style={{...S.btn, width: '100%', background: '#e2e8f0', color: '#2d3748'}} onClick={() => setReassignWarrant(null)}>Cancel</button>
          </div>
        </div>
      )}

      <div style={{marginTop: '40px', textAlign: 'center', color: 'white', opacity: 0.8}}>
        <p>📊 Total: {stats.total} | Showing: {filteredData.length} | Staff: {Object.keys(staffList).length}</p>
      </div>
    </div>
  );
}
