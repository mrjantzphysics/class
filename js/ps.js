// Physical Science: one page per unit in Riley's board format (Scale, Notes, Practice by level + Mixed Review).
// Links open Google Drive files: k = "d" Google Doc, "s" Google Slides, "f" any Drive file (PDF, pptx).
// lv = levels a notes deck covers. x = 1 marks a file still in Mr. Jantz's My Drive (share it or move it into
// the PS.# unit folder so students can open it). ck = teacher-only notes, never shown on the site.
const L = (t, k, i, lv, x) => ({ t, k, i, lv, x });
// Target Practice web app (the /exec link). ?unit=N opens that unit. tp: 0 on a unit = not in the app yet (shown gray).
window.PS_TP = "https://script.google.com/macros/s/AKfycbwr-sO2xwW5sSQjx-wIXQ41fDnXb0jvB7slBxTenkRTFg40BFK4UJpTF3yl-MCfzGvXow/exec";
// Semester 1 midterm review page (#ps-midterm). Files are the approved study guide + key (Physical Science > Semester & Final Exams).
window.PS_MIDTERM = {
  title: "Semester 1 Midterm Review",
  date: "Thursday 12/17",
  about: "The midterm is Thursday, December 17. It has 100 multiple-choice questions on the Level 1 and Level 2 targets from Units 1-6. You will have a full periodic table during the test.",
  guide: [L("Midterm Study Guide (PDF)","f","1N3tm2_gb_GsWhFw0xiFjKBKvqeJ7KLRF")],
  key: [L("Full Solutions (PDF)","f","1PZmXuZKCNLhQGJ__oaWxGRP3Zy4GOWOz")],
  // first page of each unit in the study guide PDF (7 = answers), for "Study guide: pages 4-5" in quiz results
  pages: {1: 2, 2: 4, 3: 6, 4: 8, 5: 11, 6: 13, 7: 15}
};
// Riley 12-10: midterm quiz results go to Mr. Jantz through a Google Form (pre-filled link; entry = the Results question).
// null = no "Send my results" box.
window.PS_RESULTS_FORM = null;
// Riley 12-09: "get the other units added to the website as coming soon" (names from the PS.# shared-drive folders). Gray, not linked.
window.PS_SOON = [{n:7,name:"States of Matter"},{n:8,name:"Reactions of Matter"},{n:9,name:"Data Analysis and Graphing"},{n:10,name:"Motion"},
  {n:11,name:"Forces"},{n:12,name:"Energy"},{n:13,name:"Waves, Sound and Light"},{n:14,name:"Electricity"}];
window.PS_UNITS = [
{n:1,name:"Measurement",scale:["d","1uvav9xCFqa12bcpO54rGnTpV4Jee2P1ar-fG6594_CI"],pk:L("Student Packet","d","1TX_ge0SsSZNLeLlBA2WYTJ8gSvYFkQutnR-DIdvSJCw"),pkKey:L("Full Solutions","d","1GrrMlRW2qLDD0UknB4y0IYFoVQ3HUg6FHOWvzS8V9GY"),
notes:[L("Measurement Vocabulary","s","18UxK1TpkioVLYKbEyO4ig2YQ8oXhFeW2oz2Np_NNRKA",[1,2]),L("Measurement","s","1MDI9BFCSHuOCBED1uyK-PLGSXPD6lah72NBnT_5gUFI",[1,2,3,4]),L("Metric and SI Units","s","1SnC9rdxKHKuYzmLzlslq-5D-YitJD97w06N-yrW_3OU",[1,2]),L("Units and Conversions","s","1v2P34jkO6qvqeqRfMllM12drFbjaToEPuy4wfXwlx5o",[2,4]),L("Significant Figures","s","1tSUhdKLQtL77LkUXpKVeBv5B7_2BVXoL74AH6770J-U",[4])],
pr:{1:[L("Level 1 Practice","f","1Rsqp6rVDdUrr3fSPCIn4m9gU1XkPhaOu")],3:[L("Level 3 Practice","f","1LgVrxQkfw6N0V6hZD26QfY1LdhSOH3r1")],4:[L("Level 4 Practice","f","1dF534tclk-JnR_ft_8eW3zaRs_2RCX-x")],m:[L("Levels 1-4 Practice","f","17dMQFYLV0rn6nVHlk31Gl0TVf0WOZ2nG"),L("Unit 1 Mixed Review","f","1bv0hWSLkwLZ7mqix2IqeHaY_voQt-1Y3")],2:[L("Level 2 Practice","d","1CvXSFmJ7obwdOlOhMgl_jjlN54-W7lnVosEGkshKpHY"),L("Metric and SI Units Practice","s","1kQCYKXk302S54GgE-r3PGaFza8zQOMd2dSzmTWpRUHo"),L("Measurement Notes Practice","s","137itSe1OXoPWFQCyF6Kdv6HeQJcYGNGQADIX_1N9jQM")]},
ck:["Level 1, 3, 4 and Mixed Review practice are my new draft PDFs in your My Drive mockups folder (keys on the last page). Final copies in PS.1 Practice should replace these links.","Measurement Notes Practice is under Level 2 by guess from its title."]},
{n:2,name:"Atoms",scale:["d","1VrhYqfrxZN7DimtCVoP59UdRZPE6O__U9NaHWyXyJWE"],pk:L("Atoms Student Packet","s","1ucjB3LUmKIL9EKB0-dUpmnGA_5X2qO9SVh2jSLlsZ8Y"),pkKey:L("Full Solutions","s","1HbFwyght6lBUrps4KlDIgKaEEYZQL9hNagPAXiLHXM8"),
notes:[L("Atoms Vocabulary","s","1HZdjdE62kGyKZKrCdAbS_7tLKnKr2S6k_om5p_0qCKA",[1,2]),L("Structure of the Atom","s","1qeV1MdUAiHpYvtYXoyCbpvGD3jLS9n55_W43I0YEqZs",[1,2]),L("Atomic Symbols","s","1oLaLWqjtB14Q_sIYoId9GVCOxTM6HZngb0KEUdD-1XA",[3]),L("Bohr Models","s","1ypw5psTWV3Vn8pCCSP7HtofANchduvKDXLh5i4izNec",[3]),L("Lewis Dot Diagrams","s","1H6veryg9GXk0NNxx9NHbLG-14viKdCpPzhtR5VmA1vQ",[3]),L("Isotopes","s","1bRgraWF4BKhOp-rK2M8dLH_Vu4Df1Z7NJVuBH_Mg9LA",[2,3,4]),L("Atomic Models","s","1XAgV8HowoR50TIQF2Xd2at0n2H4uvLtKgZ5pfcSl6ds",[4])],
pr:{1:[L("Intro to Atomic Structure Practice","f","14YKoZhWRmKW3Ew2XzzZCG_f9cS8WuJ8X")],2:[L("Structure of the Atom Practice","f","1MzNoEXaM971_SqtrPV5fK0wOeJiFvkrh"),L("PhET Build an Atom","f","1FMMOM_CqlM3RIFnZ_5nXEahZDb4iSSY_")],3:[L("Atomic Symbol Practice","f","1mbbp8kUezLdjys308Lrj0UOtW7YwqLvu"),L("Bohr Model Practice","f","1DjD0r2VDHOhDuMZVhbgqs9xOmtXAt89Y"),L("Bohr Model Extra Practice","f","1FGN9bo7usHrIGdLpFgIL7ssn2MdSb6Sc"),L("Lewis Dot Practice","f","1MMeDudDczEIpKlG0wq-IxZVV8b_p20jF")],4:[L("Level 4 Practice","f","1rXALheUAPGVb57Bm_HkSUc3jYONhsAEP")],m:[L("Levels 1-4 Practice","f","1S6MQo-xaa1BpO31Fk67YAUr-xCo9DKb1"),L("Unit 2 Mixed Review","f","14U_67ShKMIodjMYiiE9N1G8bKdBQFzKk"),L("Atoms Level 1-3 Practice","d","19bKRP4Rqs6-KEmn6C9-wOKNfaVtxa3P7linEab7Y9nQ"),L("Practice Test (Levels 2-3)","d","1FiYU4D3_0794hImdIa_zXM1b-cIgi_LcvXPDo9S-34M")]},
ck:["Level 4 Practice, Unit 2 Mixed Review and the Atomic Models notes are my new drafts in your My Drive mockups folder. Move final copies into PS.2.","Intro to Atomic Structure (Level 1) and PhET Build an Atom (Level 2) are placed by guess.","Practice Test is the file named \"Copy of U4 - L2&L3 - PRACTICE TEST\" (Atoms was Unit 4 in the old numbering).","Left out: \"Copy of U4 - Daily Practice Packet\" and \"Copy of U4 - L2 & L3 Packet\". Tell me if they should go in."]},
{n:3,name:"Periodic Trends",scale:["d","1F1DFkD_1CiiILHzZ36rbDYHjcXYxafGS_vfNI-QZiic"],pk:L("Periodic Trends Student Packet","s","1mP_Z4WhocZM6b5LXCxwUWItMVCLEDd60_O2mecsDfI8"),pkKey:L("Full Solutions","s","1whkH5OAi0keLmWgt9gh6qbrm-of66hw3fIUG83-8Wuo"),
notes:[L("Unit 3 Vocabulary","s","1w-lVaU6T9e38Jj_8176YTDqapJKbipApPi59c31nrJM",[1,2]),L("Element Families","f","1amdoVohhXXQj3aSZcggY4EK9tvevzRUi",[2,3]),L("Using the Periodic Table","s","1HzFCYCUhvlX5lK-NC3zYTDdZYN2Nm3Tt5KagFWqKByM",[3]),L("Lewis Dot Structures and Properties","s","15iz1AEG1ST-e9SE9rmD5HOEk_6X4-7Z3673N8OpKUtQ",[4]),L("Periodic Trends","s","16dAMs6fXXpBBOGvv5BL4imn8pmt64Kyg3F1evebWeP8",[4])],
pr:{1:[L("Level 1 Practice","f","16jUb9aLGRQqppjqyKcFCP8OA0Cw0HprF")],m:[L("Levels 1-4 Practice","f","1u0_PiUreaji5fnHJzv4szmGWmpRUMTCj"),L("Unit 3 Mixed Review","f","1ASS4kn_x_G0qwDvKAe4iUIrJmf9wiB3T")],2:[L("Periodic Table Coloring","d","1t1p5-W29iZ5gP_6BhmNnRh-XI4RqnvAuP8HPtmrzTWU")],3:[L("Periodic Table Worksheet","f","1Bik_Dp5ZKJnGXIatIzRict9s0qBWQ9_X"),L("Periodic Aliens","f","1BffEfLJN1Ey17XF4zk0PQhFvHes_Kdan")],4:[L("Lewis Dot Structures and Properties Practice","s","1M6JcRg77HFwI_P76h-sbg8DrjkaR3RWoIkjQcNW7gEI")]},
ck:["Level 1 Practice, Unit 3 Mixed Review and the Periodic Trends notes (atomic radius and ionization energy, target 4B) are my new drafts in your My Drive mockups folder.","Coloring (Level 2), Periodic Table Worksheet and Periodic Aliens (Level 3) are placed by guess from their titles.","Left out the Bingo cards and clues (they look like teacher materials)."]},
{n:4,name:"Bonding and Compounds",scale:["d","112X56V_-atyUeiYcj91XmX0Obtn06sACtIam_PpyYAE"],pk:L("Unit 4 Student Packet","s","16QPsmwwMKNq2s-Mt3BKm_9BrqqdGaGRrA5VaM2qJKNo"),pkKey:L("Full Solutions","s","1y2p2QP97g00nBsKa_hccqEeOJFEx5yBX5vOsfCshsRE"),
notes:[L("Bonding and Compounds Vocabulary","s","1FsQvoUTky0WjgOzPLBgNcsyYuxLT4tHTHTDP_VGf-qk",[1,2]),L("Types of Bonding","s","1HbbmIfAvypwzLDADdYIK7N_z2M6abk7FRpW2iiIBZfU",[2]),L("Naming Compounds","s","16wuOXN6DbPnmmwr9J37VjeXjwXO-O9aMHwzJYi-V1LE",[2]),L("Covalent Bonding","s","1j0Htj-ppWLC4H5evFxBCFdxsp3GlMO45DgXDMD09PS0",[3]),L("Formula Writing (Ionic)","s","1nSlsagE59di65bt8T59KQStzwx_sngkFAuACbt1cLiE",[3]),L("Transition Metals and Polyatomic Ions","s","1oMaGSpBz0FyNyM5jziP_Ygs05jFZTUIeoDTQlV-eAbI",[4])],
pr:{1:[L("Level 1/2 Vocab Warm Up","f","17fx9veWr7jTDdRpEqn1ihKAqAYKGhNud")],2:[L("Types of Bonding","f","1zMhlaxvzkv6fRdj6bVRCPWb8AsByvDeX"),L("Ionic and Covalent Sort","f","1ic4oOSEOJps8noeD5pk4sYRsX6aQrsiF"),L("Ionic and Covalent","f","1Bju5zVKClRAObYEBMPqil0DP9SBfG7Z_"),L("Naming Practice","f","1xVnUpnZnHDLdrYdyJqe6qQkS0fLFDCIz"),L("Naming Ionic and Covalent Compounds Practice","f","1nAslRkZzdXPXYhYXxlA9iywL-eeJ0btb")],3:[L("Lewis Structures Practice","f","1Bj8PRV41CVf1JDtuiCHeG4p1Bblv5GkS"),L("Formula Writing Practice","f","1kKdXoKLA0sgXWhFNK6jK7z4hkRGBrggZ"),L("Ionic Compound Formula Writing","f","1_CQolFBnX-c56zCsw6txARrlHh3CijYZ"),L("Covalent Compound Puzzles","f","1xU4MO4Lm8UF2rTgzupX-b6yLHOy9vRSQ")],4:[L("Transition Metal Ionic Practice","s","1RuHSqTBIrEUwwiLqiaZClW9VRZZ4XFjf8p-wXDrLn_c"),L("Polyatomic Ion Practice","s","1m5O5uMWiUbDJc9JdJSQWKBHa2fKg0CaRDoRbWB8qaFk")],m:[L("Levels 1-4 Practice","f","1XRaogWupz3lW2m4Vx9DH4mHwxig3Yoq9"),L("Unit 4 Mixed Review","f","1cFxU3ANiSYcauHFCNEr3RYiK4H3IV76b"),L("Practice Test (Levels 2-4)","f","1ujQjxNKtxGU9w7D2NYSpI_giYiE38mAD")]},
ck:["Level 4 notes link the combined deck you used this year. The older Transition Metals and Polyatomic Ions decks are left out.","Naming Ionic and Covalent Compounds Practice may be Level 3 (3C) rather than Level 2, and Covalent Compound Puzzles may be Level 2 (2C).","Left out: Banning H2O (intro activity)."]},
{n:5,name:"Classification of Matter",scale:["f","1xcYU6O2JPXnYW96tpfIpHvmeJ4gP2Nhb"],pk:L("Unit 5 Student Packet","d","1-6DWmoro7leLYmZnFrugsy8MDs_MXdqDSLXC0YtEIqw"),pkKey:L("Full Solutions","d","1H0-IsO1CwLOJavlnrbUhsQE4BODRme0TQu1sbibFs60"),
notes:[L("Unit 5 Vocabulary","s","1LXsnlyoXEtGMLg2DVGt5fDHBglvY6mUZcWDcUk27Z3w",[1,2]),L("Elements, Compounds and Mixtures","s","1z0mLAE84X2Eb-RTWHcePQbLYSTrPqA8b_RU2t8DGF6I",[2,3]),L("Solutions","s","1ELwp21JQYAfxDjzYqQsqVuA0ROIA2Bs6Ol6XQ3kRhBM",[2,3,4]),L("Level 4 Notes: Temperature, Pressure and Solubility","s","1QSYdiJXjZeyY3n8EYQp8OGfLuvPBrTBdNqckNnK_B7k",[4])],
pr:{1:[L("Level 1 Practice","f","17R1usMF4HcumhTCuvM_joEHM-5I6sZsx")],2:[L("Level 2 Practice","f","1NR8mqEKjAluNsy1pUoWxQCxzctK2oWBB")],3:[L("Pure Substances vs. Mixtures Sort","d","1G0dU2jD4xQ5PMC5SzT3JJpJ3vReAtUPZWXd2XWl2TRU"),L("Solutions Practice","f","1uZxKEdKRFibPfHxyw5FISDTkOnjqHPxx")],4:[L("Level 4 Notes and Practice Sheet","f","1SZSlBWC4Tzi3SupOn23as3XYmT64T93l"),L("How Much Will Dissolve? Lab","f","1J_vlJYIz8WkclTyRYuZ9DQYZTXWJR8Es")],m:[L("Levels 1-4 Practice","f","1x1ldCRMBurRd0vRAyvwg872ExWvdSO2F"),L("Unit 5 Mixed Review","f","1W7stCKwT_E792ytiWYLqsL9wk6zs10Pq"),L("Classification of Matter Whiteboard Game","f","1dzPxW67t3Q0SFRkPuMz2hyCkuQtVaqtN")]},
ck:["Four files (the packet, Level 4 notes, Level 4 sheet, the lab) are in your My Drive mockups folder, not the shared drive. Students can't open them until you share them or move them into PS.5.","The lab link is the doc named DRAFT v6. Swap in the final copy if you have one.","Level 1, Level 2 and Mixed Review practice are my new drafts in the mockups folder too.","Solutions Practice is an older Word file placed at Level 3 by guess."]},
{n:6,name:"Properties of Matter",tp:0,scale:["f","1S0UwbhJOVrYRvBANXHl1LhBu_u7ZIJ3y"],pk:L("Unit 6 Student Packet","f","1q0UnTrPbG1ycmmhBttYQTKod0zkdgdUi"),pkKey:L("Full Solutions","d","11kEFdOIjgABHE7OwEN-0H4dqajvYjzOLalc0jQzE5jE"),
notes:[L("Properties of Matter Vocabulary","s","1qi8jnW5NKynFjF6Au7OaJ_nKdcXXmR1OS-zf6v2WrmM",[1,2]),L("Chemical and Physical Properties","s","1sITHVoxwcK779gFwRwXnYkkc3IKHKrJqgZDnPANAaDs",[1,2]),L("Chemical vs. Physical Changes","f","1KaiTAehwtVdOaoCIgztPOJF-lHFvWSTd",[2,3]),L("Density","f","18xDik_PqAzoFST0y0T9lbvqcCJ79NWOp",[2,3]),L("Properties at Work","s","1hCeQKFNPgihELGNqcnSfGumKa3bhNxyUqgWkiLwb538",[4])],
pr:{2:[L("Physical and Chemical Properties","f","1-ZkCMlBrGRxLSAfS9zryHgbF8kmnbv2P"),L("Chemical and Physical Changes","f","1-_7fCaFMgpSXtUzTt_K6cfJX-hQMXb0r"),L("Chemical and Physical Changes (Tier 2)","f","1-oVb6ZXLfmi5vHGRLwt61hUEvDyrUs8c")],3:[L("Chemical and Physical Changes (Tier 3)","f","1-ouaCE18fb1XappVl9s3EZk4vmNsoJj_")],4:[L("Properties at Work Practice","f","1ZsAdM3UCYA_CH4d1Nb0dt4qxVvD3sOS9")],m:[L("Levels 1-4 Practice","f","1lOdG6bWjV346rpx7qQwuv0HUMfdJTjqA"),L("Unit 6 Mixed Review","f","10jACIb0aKQcIZLrkOT_Scf7oRzcSJtjK")]},
ck:["The Density Practice and Density Lab handouts aren't in Drive yet. Once they're in PS.6, I'll add them under Level 2 and Level 3.","Properties at Work Practice and Levels 1-4 Practice are the draft PDFs in your My Drive mockups folder (keys on the last page). Final copies in PS.6 should replace these links.","No separate Level 1 file; Level 1 practice is page 1 of Levels 1-4 Practice.","The Tier 2 and Tier 3 PDFs are from 2022."]}];
// Printed practice with the answers on its last page (shown next to the link). Riley 12-08 site review.
// Riley 12-08 "make keys for everything ... in red": practice file id -> its red key PDF (My Drive unit folders).
// practice sheet id -> red answer key PDF (Riley 12-08 "make keys for everything ... in red"; My Drive unit folders)
window.PS_KEYS = {
  "1CvXSFmJ7obwdOlOhMgl_jjlN54-W7lnVosEGkshKpHY": "1YR5DTLQf-tIPpFlVdEZtL1_1EKQMC3E1",
  "137itSe1OXoPWFQCyF6Kdv6HeQJcYGNGQADIX_1N9jQM": "1fXpGE7xKENu6vqe7JVQez281pXIrroWL",
  "1kQCYKXk302S54GgE-r3PGaFza8zQOMd2dSzmTWpRUHo": "1WuIuvnUoJxFv2jvjFlDyQVM_qhvxL67w",
  "1mbbp8kUezLdjys308Lrj0UOtW7YwqLvu": "11YjLs4p1tMXv1mGA9M_7SAVXAmK9FlVz",
  "19bKRP4Rqs6-KEmn6C9-wOKNfaVtxa3P7linEab7Y9nQ": "1VqEWf5UUu0OQfwpK8MjLNW1G6BuoymuR",
  "1FGN9bo7usHrIGdLpFgIL7ssn2MdSb6Sc": "1jaZHdKW75sxPRdlFznF3QSyytzOHB8hT",
  "1DjD0r2VDHOhDuMZVhbgqs9xOmtXAt89Y": "1_49VjXoPb92y16eMggj0WtOhR4EXAJSn",
  "14YKoZhWRmKW3Ew2XzzZCG_f9cS8WuJ8X": "1ENkNiBnaYdEUgwNvIpEQfw5uaYdCxXh6",
  "1MMeDudDczEIpKlG0wq-IxZVV8b_p20jF": "1cK9m_l1Uk1r5IhcEWpQHJ3mOwDCuwAiz",
  "1FMMOM_CqlM3RIFnZ_5nXEahZDb4iSSY_": "1IL7c4NEMsaV9XQsRCggIzbDQaGxtQ8bc",
  "1FiYU4D3_0794hImdIa_zXM1b-cIgi_LcvXPDo9S-34M": "1l-r0oVKj6125dO1iuVF2t_l0PanxVPWa",
  "1MzNoEXaM971_SqtrPV5fK0wOeJiFvkrh": "1UyYPwAYQkbs3UqcpPrXiMzDiuIrTFHoP",
  "1t1p5-W29iZ5gP_6BhmNnRh-XI4RqnvAuP8HPtmrzTWU": "1qJ_7T6qcauopepQG1gjKvHB4fvfYIIOk",
  "1M6JcRg77HFwI_P76h-sbg8DrjkaR3RWoIkjQcNW7gEI": "1Sk_xwaMnhPfXelTNWkP6KXKAG57aIUTi",
  "1BffEfLJN1Ey17XF4zk0PQhFvHes_Kdan": "1WJzpbiJgZnjQBYJtX3J7Sg1gfXi_w_Gi",
  "1Bik_Dp5ZKJnGXIatIzRict9s0qBWQ9_X": "1gG-o9Mznuo9HieWjju14BErS0If2mId3",
  "1zMhlaxvzkv6fRdj6bVRCPWb8AsByvDeX": "19EpezHl-zl4SiFy5-y2io_76gtCcRW9H",
  "1Bju5zVKClRAObYEBMPqil0DP9SBfG7Z_": "1-sWAjJqJQEAc8B2p_DtVpAENrC70gjQ1",
  "1xU4MO4Lm8UF2rTgzupX-b6yLHOy9vRSQ": "1eByt6JH37_mNZ-H1RoqC5y_WtvI9igu7",
  "1kKdXoKLA0sgXWhFNK6jK7z4hkRGBrggZ": "1nmZXzpHlzQwER40TyrMWDRvmmB3VKXki",
  "1_CQolFBnX-c56zCsw6txARrlHh3CijYZ": "1LZIUlEh6J9Xrp2roEOlC0G9bHy4Xt-8n",
  "1ic4oOSEOJps8noeD5pk4sYRsX6aQrsiF": "1IjXbtA04RyAkg4oN4O3TKWTXJVwOKNDy",
  "1RuHSqTBIrEUwwiLqiaZClW9VRZZ4XFjf8p-wXDrLn_c": "1aREHici-1blYOUNyX2Zt3qRctGZyXkBJ",
  "1Bj8PRV41CVf1JDtuiCHeG4p1Bblv5GkS": "1YWp-H-M37PljKUkKMOKt0oJASqIW7kNX",
  "1nAslRkZzdXPXYhYXxlA9iywL-eeJ0btb": "11CG-xz46zLb7x24-K-hLXR4jPg8Ip18T",
  "1xVnUpnZnHDLdrYdyJqe6qQkS0fLFDCIz": "1IaJ6vTW5Jxa6KYCZ_qohrPt4aOLX07yy",
  "1m5O5uMWiUbDJc9JdJSQWKBHa2fKg0CaRDoRbWB8qaFk": "18WdogUK2RwRTpXw1xcrpIG1wO2vaVRTj",
  "1ujQjxNKtxGU9w7D2NYSpI_giYiE38mAD": "1rJTSqv3lclp1Ms1sMPz83-jZQUxNsAQk",
  "1G0dU2jD4xQ5PMC5SzT3JJpJ3vReAtUPZWXd2XWl2TRU": "12lcUOP4j_vq_ug_4AUkc9tAKKsEjB9kY",
  "1J_vlJYIz8WkclTyRYuZ9DQYZTXWJR8Es": "1kxZ015UP5evqf4fvlXSZDTyQomPP7jXc",
  "1SZSlBWC4Tzi3SupOn23as3XYmT64T93l": "1CXK2Hp3M_gcVdX7o-8WnUZDe-qZroe7f",
  "1uZxKEdKRFibPfHxyw5FISDTkOnjqHPxx": "1eaTT4wzy5-yc3RAchdT7cBJ8elpwp6T5",
  "1-_7fCaFMgpSXtUzTt_K6cfJX-hQMXb0r": "18SqM2KUnlx2R0jb56mft2_T-DTwmUWTD",
  "1ZsAdM3UCYA_CH4d1Nb0dt4qxVvD3sOS9": "1J5oC9plSMOBmjbq9Cxt4gvpubr7Qwjzz",
  "1-ZkCMlBrGRxLSAfS9zryHgbF8kmnbv2P": "1eRz4SrfNfNvPmMiJGVdRH2zkEaD145XM",
  "1-oVb6ZXLfmi5vHGRLwt61hUEvDyrUs8c": "1h6C4eT1L8ZDXBBkcH6DvQAD1QVyG2GFM",
  "1-ouaCE18fb1XappVl9s3EZk4vmNsoJj_": "1Kxzp7HobDZmgtb7HOj-WJH8_JD3Ccp-Q"
};
// slide decks whose answers are already on the slides
window.PS_SLIDE_KEY = ["17fx9veWr7jTDdRpEqn1ihKAqAYKGhNud", "1dzPxW67t3Q0SFRkPuMz2hyCkuQtVaqtN"];
window.PS_HAS_KEY = ["1Rsqp6rVDdUrr3fSPCIn4m9gU1XkPhaOu", "1LgVrxQkfw6N0V6hZD26QfY1LdhSOH3r1", "1dF534tclk-JnR_ft_8eW3zaRs_2RCX-x", "1bv0hWSLkwLZ7mqix2IqeHaY_voQt-1Y3",
  "1rXALheUAPGVb57Bm_HkSUc3jYONhsAEP", "14U_67ShKMIodjMYiiE9N1G8bKdBQFzKk", "16jUb9aLGRQqppjqyKcFCP8OA0Cw0HprF", "1ASS4kn_x_G0qwDvKAe4iUIrJmf9wiB3T",
  "1cFxU3ANiSYcauHFCNEr3RYiK4H3IV76b", "17R1usMF4HcumhTCuvM_joEHM-5I6sZsx", "1NR8mqEKjAluNsy1pUoWxQCxzctK2oWBB", "1W7stCKwT_E792ytiWYLqsL9wk6zs10Pq", "10jACIb0aKQcIZLrkOT_Scf7oRzcSJtjK"];
