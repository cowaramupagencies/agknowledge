export const DISCLAIMER = "General guidance only. Customers must check the current product label, SDS, APVMA approvals/permits, and confirm suitability for their exact use before applying or relying on this advice.";

const RAW_PRODUCTS = [
  ["MIC-15", "Microthiol Sulphur 15KG", "Viticultural Chemicals", "UPL", "Fungicide"],
  ["CRUCIAL-20", "Crucial 600 Glyphosate - 20LTR", "Chemicals", "NUFARM", "Herbicide"],
  ["SODHY-20", "Sodium Hypochlorite 20L - Chlorine", "Chemicals", "ENVIRO", "Disinfectant/Cleaner"],
  ["BIFFO-20", "Biffo Glufosinate 200 -20LTR", "Viticultural Chemicals", "NUFARM", "Herbicide"],
  ["AGENT-PROLECTUS-10", "Prolectus Fungicide,10L", "Agency Chemicals", "SUMITO", "Fungicide"],
  ["ECOSHS-25", "Eco Sheild Snail And Slug Killer 25KG", "Viticultural Chemicals", "OCP", "Bait/Rodenticide"],
  ["THI-10", "Thiopron 10Lt", "Chemicals", "UPL", "Agricultural Chemical"],
  ["SWI-5", "Switch 5KG", "Viticultural Chemicals", "SYNGEN", "Agricultural Chemical"],
  ["1080-46", "1080 4.6 Gm Poison Oats 12 Oat", "Chemicals", "S7", "Bait/Rodenticide"],
  ["SUSCG-10", "Suscon Green 10KG", "Viticultural Chemicals", "EXTERM", "Bait/Rodenticide"],
  ["PROSPER-10", "Prosper 10LTR", "Viticultural Chemicals", "BAYER", "Fungicide"],
  ["FUSI-1", "Fusilade Forte 1 LTR", "Viticultural Chemicals", "NUFARM", "Herbicide"],
  ["XVER-500", "Bainbridge Rodent Bait Blocks 500G", "Chemicals", "BAINBR", "Bait/Rodenticide"],
  ["OCP-ECOSULPHUR-10", "Ocp Ecosulphur 800Wg 10KG Organic Fungigide", "Viticultural Chemicals", "OCP", "Fungicide"],
  ["ROUNDU-ULTRMAX-20", "Roundup Ultramax 20L", "Chemicals", "BAYERS", "Herbicide"],
  ["SPOTL-PLUS-5", "Spotlight Plus, 5L", "Viticultural Chemicals", "AGNOVA", "Herbicide"],
  ["ENTRUST-1", "Entrust Organic Insecticide 1Lt", "Viticultural Chemicals", "CORTEV", "Insecticide"],
  ["MEASJUG-3", "Chemical Measuring Jug 3L", "Chemicals", "SILVAN", "Equipment"],
  ["SCA-SC600-10", "Scala Sc600 10Lt", "Chemicals", "BAYER", "Fungicide"],
  ["ASSOCIA-METS-500", "Associate Metsulfuron, 500G", "Chemicals", "LANDMAR", "Herbicide"],
  ["BOTECTOR-1", "Botector 1KG", "Agency Chemicals", "SUMITO", "Fungicide"],
  ["AVA-EVO-500", "Avatar Evo, 500G", "Agency Chemicals", "FMC", "Insecticide"],
  ["HYDROC-20", "Hydrochloric Acid 20LTR (Please Return Drum)", "Chemicals", "PACKAGI", "Disinfectant/Cleaner"],
  ["FUSI-5", "Fusilade Forte  5 LTR", "Viticultural Chemicals", "NUFARM", "Herbicide"],
  ["TRI-BASEB-10", "Tribase Blue 10LTR", "Chemicals", "OSMOSE", "Fungicide"],
  ["VAN-PRO-325", "Vanquish Pro Ant Bait Gel 325G", "Chemicals", "TROJAN", "Bait/Rodenticide"],
  ["WETT-1000-1", "Wetter 1000 Wetting Agent 1L", "Chemicals", "AGPRO", "Adjuvant/Wetter"],
  ["MIL-MAN-20", "Syngenta Mildew Manager, 20L", "Viticultural Chemicals", "SYNGEN", "Fungicide"],
  ["MEASJUG-5", "Chemical Measuring Jug 5L", "Chemicals", "SILVAN", "Equipment"],
  ["MEASJUG-500ML", "Chemical Measuring Jug 500mL", "Chemicals", "SILVAN", "Equipment"],
  ["CLAW-2", "Claw 350Sl Herbicide 2Lt", "Chemicals", "MALGARA", "Herbicide"],
  ["LIASE-20", "Liase, 20L", "Viticultural Chemicals", "SHARDAB", "Adjuvant/Wetter"],
  ["RABBAIT-BUNNY-2.5", "Rabbait Bunny Bait 2.5KG", "Chemicals", "PSTCL", "Bait/Rodenticide"],
  ["RACPA-500", "Racumin Paste 500Gm", "Chemicals", "BAYER", "Bait/Rodenticide"],
  ["OMEN-LEMAT-290-10", "Omen/Le-Mat 290 Sl, 10LTR", "Viticultural Chemicals", "ORCHARD", "Herbicide"],
  ["RABBAIT-BUNNY-5", "Rabbait Bunny Bait 5KG", "Chemicals", "PSTCL", "Bait/Rodenticide"],
  ["RIDG-PLUS-9", "Ridomil Gold Plus 9KG", "Viticultural Chemicals", "SYNGEN", "Fungicide"],
  ["HORTI-OIL-5", "Synertrol Horti Oil 5Lt", "Viticultural Chemicals", "IMTRADE", "Adjuvant/Wetter"],
  ["VITI-WET-20", "Viti-Wet, 20Lt", "Viticultural Chemicals", "ORCHARD", "Adjuvant/Wetter"],
  ["WEEDM-DUO-5", "Weedmaster Duo 5Lt", "Chemicals", "NUFARM", "Herbicide"],
  ["MIGIWA-5", "Agnova Migiwa Kinoprol Active, 5Lt", "Agency Chemicals", "AGNOVA", "Adjuvant/Wetter"],
  ["APPLAUD-1", "Applaud Insecticide 1L (Inc Drum Muster)", "Viticultural Chemicals", "SST", "Insecticide"],
  ["MEASJUG-250MM", "Chemical Measuring Jug 250Mm", "Chemicals", "SILVAN", "Equipment"],
  ["ECO-CARB-20", "Eco Carb 20KG", "Chemicals", "FRANKIP", "Fertiliser/Nutrient"],
  ["GAL-750-1", "Gallery 750 Herbicide 1KG", "Chemicals", "RICHHIL", "Herbicide"],
  ["GLYP450-20", "Glyphosate 450, 20L", "Chemicals", "AIRR WHS", "Herbicide"],
  ["METSUL-METHYL-40", "Metsulfuron Methyl Herbicide 40Gm", "Chemicals", "LANDMAR", "Herbicide"],
  ["SLASHE-1", "Slasher  Herbicide 1Lt", "Agency Chemicals", "AGNOVA", "Herbicide"],
  ["HORTI-OIL-20", "Synertrol Horti Oil 20Lt", "Viticultural Chemicals", "IMTRADE", "Adjuvant/Wetter"],
  ["CUSTODIA-10", "Custodia Forte Fungicide 10L", "Agency Chemicals", "ADAMA", "Fungicide"],
  ["FLUTE-5", "Flute Fungicide 5L 'Agnova Agency Product'", "Agency Chemicals", "AGNOVA", "Fungicide"],
  ["KUSABI-300-5", "Kusabi 300Sc Fungicide 5L 'Agnova Agency Product'", "Agency Chemicals", "AGNOVA", "Fungicide"],
  ["MIRAVIS-5", "Miravis Fungicide Grp 7 5L", "Viticultural Chemicals", "SYNGEN", "Fungicide"],
  ["TALENDO-5", "Talendo Fungicide 5L (Inc Drum Muster)", "Viticultural Chemicals", "SST", "Fungicide"],
  ["TELDO-5", "Teldor 5 LTR", "Viticultural Chemicals", "BAYER", "Fungicide"],
  ["KENTAC-20", "Kentac Alpha-Cyp 100Ec 20Lt", "Agency Chemicals", "AIRR WHS", "Insecticide"],
  ["BELANTY-10", "Basf Belanty 10Lt", "Viticultural Chemicals", "BASF", "Fungicide"],
  ["DELUGE-5", "Deluge Low Foam Wetter 5Lt", "Agency Chemicals", "SST", "Adjuvant/Wetter"],
  ["DIPEL-5", "Dipel Df 5KG", "Viticultural Chemicals", "SYNGEN", "Insecticide"],
  ["INTERVENE-2.5", "Intervene 2.5KG", "Agency Chemicals", "SST", "Insecticide"],
  ["IRONMAX-15", "Ironmax 15KG", "Viticultural Chemicals", "DE SANG", "Bait/Rodenticide"],
  ["MYCLOSS-XTRA-5", "Mycloss Xtra Fungicide 5L (Inc Drum Muster)", "Viticultural Chemicals", "SST", "Fungicide"],
  ["PRIMABUFF-10", "Primabuff 10Lt", "Agency Chemicals", "IMTRADE", "Adjuvant/Wetter"],
  ["SPRAYSEED-20", "Spray Seed 20 Litres *S7*", "Chemicals", "NUFARM", "Herbicide"],
  ["SWI-1", "Switch 1KG", "Viticultural Chemicals", "SYNGEN", "Fungicide"],
  ["VITI-WET-5", "Viti-Wet, 5L", "Viticultural Chemicals", "ORCHARD", "Adjuvant/Wetter"],
  ["TRIVOR-5", "Adama Trivor Dc, 5L", "Agency Chemicals", "ADAMA", "Fungicide"],
  ["MIGIWA-1", "Agnova Migiwa Kinoprol Active, 1L", "Agency Chemicals", "AGNOVA", "Adjuvant/Wetter"],
  ["MIRAVIS-1", "Miravis Fungicide Grp 7 1L", "Viticultural Chemicals", "SYNGEN", "Fungicide"],
  ["SERENADE-OPTI-5", "Serenade Opti Wp 5KG Bag", "Viticultural Chemicals", "BAYER", "Fungicide"],
  ["ALLCLEAR-DS-1", "All Clear Ds 1L (Spraytank Clean & Decontaminator)", "Chemicals", "ORCHARD", "Agricultural Chemical"],
  ["24DB-20", "2,4-Db 500 (Formerly Buttress), 20L", "Chemicals", "NUFARM", "Herbicide"],
  ["CHAMP-CUOH-10", "Champ Copper  Hydroxide 500Wg 10KG (Organic)", "Viticultural Chemicals", "NULINE", "Fungicide"],
  ["EXPAND-10", "Expand 10Lt", "Agency Chemicals", "SST", "Adjuvant/Wetter"],
  ["SFS-FA-85-25", "Sfs Fulvic Acid Powder 85% 25KG", "Chemicals", "AGPRO", "Fertiliser/Nutrient"],
  ["FUMITOXIN", "Fumitoxin  Per Flask *S7*", "Chemicals", "DEGESCH", "Disinfectant/Cleaner"],
  ["SPRAYSEAL-1", "Omnia Sprayseal (Gelseal) 1L", "Chemicals", "ORCHARD", "Agricultural Chemical"],
  ["KAMBA-M-5", "Kamba M, 5L", "Chemicals", "AIRR WHS", "Herbicide"],
  ["VITAE-5", "Vitae 5L (Legend)", "Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["LI700-10", "Li700/Companion 10Lt", "Agency Chemicals", "IMTRADE", "Adjuvant/Wetter"],
  ["PULSE-5", "Pulse 5L", "Chemicals", "NUFARM", "Adjuvant/Wetter"],
  ["SLASHE-20", "Slasher Herbicide 20Lt", "Agency Chemicals", "AGNOVA", "Herbicide"],
  ["WEEDM-DUO-BI-20", "Weedmaster Duo/Biactive 20Lt", "Chemicals", "NUFARM", "Herbicide"],
  ["SEEKER-DUO-5", "Seeker Duo 5Lt", "Agency Chemicals", "NULINE", "Fungicide"],
  ["VOLTAR-5", "Voliam Targo 5Lt", "Viticultural Chemicals", "SYNGEN", "Insecticide"],
  ["ALCOHOLE-70-15", "Alcohol E 70% 15Lt", "Chemicals", "DELOREAN", "Disinfectant/Cleaner"],
  ["AMICIDE-ADV700-20", "Amicide Advance 700 20L", "Chemicals", "AIRR WHS", "Herbicide"],
  ["AZAMAX-1", "Azamax 1Lt", "Agency Chemicals", "SST", "Insecticide"],
  ["BARRACK-BETTERSTICK-10", "Barrack Betterstick, 10L", "Agency Chemicals", "AIRR WHS", "Adjuvant/Wetter"],
  ["BROMAKIL-15", "Bromakil 15KG", "Chemicals", "AMGROW", "Herbicide"],
  ["MEASJUG-1", "Chemical Measuring Jug 1L", "Chemicals", "SILVAN", "Equipment"],
  ["CLETH-360-20", "Apparent Clethodim 360 Herbicide 20L", "Chemicals", "AIRR WHS", "Herbicide"],
  ["CONCUSSION-5", "Apparent Concussion (Glyphosate 540G/L) 5Lt", "Chemicals", "AIRR WHS", "Herbicide"],
  ["DESIGNER-10", "Designer 10LTR", "Chemicals", "NUFARM", "Agricultural Chemical"],
  ["DRUMSPANNER-20L", "Drum Spanner For 20Lt Drums", "Chemicals", "PACKAGI", "Equipment"],
  ["ECOPROTECTOR-20", "Ecoprotector 20L", "Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["ELEVATE-400-1", "Elevate 400 Ec Herbicide 1L", "Agency Chemicals", "SST", "Herbicide"],
  ["TRACKER-RED-5", "Tracker  Red Marking 5Lt", "Chemicals", "IMTRADE", "Agricultural Chemical"],
  ["HALO-5", "Apparent Haloyfop 5Lt", "Chemicals", "AIRR WHS", "Herbicide"],
  ["HASTEN-20", "Hasten (Vic Chem) 20Lt", "Chemicals", "AIRR WHS", "Adjuvant/Wetter"],
  ["KAMBA-M-20", "Kamba M, 20L", "Chemicals", "AIRR WHS", "Herbicide"],
  ["MCPA-750-20", "Mcpa Amine 750  20L", "Chemicals", "AIRR WHS", "Herbicide"],
  ["YARAMOLYTRAC-1", "Yara Molytrac 1Lt", "Chemicals", "AIRR WHS", "Fertiliser/Nutrient"],
  ["NEXUS-CO-20", "Nexus Canola Oil 20Lt", "Chemicals", "AIRR WHS", "Adjuvant/Wetter"],
  ["OXYDUL-15", "Oxydul Df 15KG", "Chemicals", "PSTCL", "Fungicide"],
  ["REVUS-5", "Revus 5Lt", "Viticultural Chemicals", "SYNGEN", "Fungicide"],
  ["SLASHE-5", "Slasher  Herbicide 5Lt", "Agency Chemicals", "AGNOVA", "Herbicide"],
  ["SOAKNWET-20", "Vic Chem Soak N Wet 20Lt", "Chemicals", "AIRR WHS", "Adjuvant/Wetter"],
  ["SPECTRUM-200-5", "Spectrum 200Sc, 5L (200G/L Imidacloprid)", "Agency Chemicals", "AIRR WHS", "Insecticide"],
  ["BROMA-2", "Surefire Broma Grain Bait, 2KG", "Agency Chemicals", "PSTCL", "Bait/Rodenticide"],
  ["UPTAKE-5", "Uptake Spray Oil Surfactant 5L (Inc Drum Muster)", "Viticultural Chemicals", "SST", "Adjuvant/Wetter"],
  ["XVER-3", "Bainbridge Rodent Bait   Blocks 3KG", "Chemicals", "BAINBR", "Bait/Rodenticide"],
  ["ALION-500-1", "Alion 500Sc 1Lt", "Viticultural Chemicals", "BAYER", "Herbicide"],
  ["MOVENTO-10", "Agency Movento 10Lt", "Agency Chemicals", "BAYER", "Insecticide"],
  ["FOAMWHITE-20", "Foam White Longlife Marking, 20Lt", "Chemicals", "PSTCL", "Agricultural Chemical"],
  ["AMITROLE-T-20", "Amitrole T, 20L", "Chemicals", "NULINE", "Herbicide"],
  ["BELOUKHA-1000", "Grochem Beloukha 1000Lt", "Chemicals", "PSTCL", "Herbicide"],
  ["CANNONADE-20", "Cannonade 212 G/L 20Lt", "Agency Chemicals", "BAYER", "Insecticide"],
  ["MEASJUG-25", "Chemical Measuring Jug 25L", "Chemicals", "SILVAN", "Equipment"],
  ["SFS-CITRAN1-5", "Sfs Citran 1 5Lt", "Chemicals", "AGPRO", "Fertiliser/Nutrient"],
  ["COLT-EC-20", "Colt Ec, 20L (Ruger)", "Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["DIU-900-15", "Diuron 900 Wdg  15KG", "Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["DOMINEX-DUO-100-5", "Dominex Duo 100Ec, 5L", "Agency Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["DRUM-PUMP-20L", "20LTR Ezi Action Drum Pump", "Chemicals", "SILVAN", "Agricultural Chemical"],
  ["OCP-ECO-COPPER-10", "Ocp Eco Copper 10KG (Organic Cert)", "Viticultural Chemicals", "OCP", "Fungicide"],
  ["HIPPO-5", "Eco Oil Hippo, 5L", "Agency Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["ENVIRODYE-R-1", "Envirodye Red 1 Litre", "Chemicals", "PSTCL", "Agricultural Chemical"],
  ["FOAMEX-5", "Foamex 5Lt", "Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["FUSI-20", "Fusilade Forte 20LTR", "Viticultural Chemicals", "NUFARM", "Agricultural Chemical"],
  ["GRAZON-EXT-1", "Grazon Extra Herbicide 1L", "Chemicals", "NUFARM", "Herbicide"],
  ["METAREX-10", "Metarex Inov  Snail & Slug Bait Pellets 10KG", "Viticultural Chemicals", "DE SANG", "Bait/Rodenticide"],
  ["SULP34-15", "Sulphuric Acid 34% 15Lt(Inc Drum Deposit)", "Chemicals", "PSTCL", "Fungicide"],
  ["PROBLAD-4", "Grochem Problad, 4L", "Chemicals", "PSTCL", "Agricultural Chemical"],
  ["RABBAIT-BUNNY-10", "Rabbait Bunny Bait 10KG", "Chemicals", "PSTCL", "Bait/Rodenticide"],
  ["SARRITOR-50-5", "Sarritor 50 Od, 5L", "Agency Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["SCA-600-5", "Scala 600 5Lt", "Viticultural Chemicals", "BAYER", "Agricultural Chemical"],
  ["SPARTAN-500", "Spartan, 500mL", "Agency Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["TESTPAPER-50", "Spray Sensitive Test Papers Pack 50", "Chemicals", "SILVAN", "Agricultural Chemical"],
  ["SUMOIL-20", "Summer Oil Vicol 20Lt", "Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["BROMA-15", "Surefire Broma Grain Bait, 15KG", "Agency Chemicals", "PSTCL", "Bait/Rodenticide"],
  ["CHIPCO-GT-5", "Chipco Gt 5Lt", "Viticultural Chemicals", "BAYER", "Agricultural Chemical"],
  ["WASPJET-PRO-400", "Waspjet  Pro Aerosol, 400G", "Chemicals", "MALGARA", "Agricultural Chemical"],
  ["ECOPAR-20", "Ecopar Sc 20Lt", "Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["FOAMEX-1", "Foamex 1 Lt", "Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["ACELEPRYN-10", "Syngenta Acelepryn Granular Insecticide 10KG", "Agency Chemicals", "SYNGEN", "Insecticide"],
  ["ACELEPRYN-4", "Syngenta Acelepryn Granular Insecticide 4KG", "Agency Chemicals", "SYNGEN", "Insecticide"],
  ["AFFIX-250-10", "Affix 250Ec (Azoxystrobin) 10Lt", "Agency Chemicals", "AIRR WHS", "Fungicide"],
  ["AVA-EVO-3", "Avatar Evo, 3KG", "Agency Chemicals", "FMC", "Agricultural Chemical"],
  ["FLUTE-1", "Flute Fungicide 1L 'Agnova Agency Product'", "Agency Chemicals", "AGNOVA", "Fungicide"],
  ["MOVENTO-3", "Agency Movento 3L", "Agency Chemicals", "BAYER", "Agricultural Chemical"],
  ["AGROSUL-750-500", "Agrosulfuron 750Wg 500Gm", "Agency Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["APPLAUD-10", "Applaud Insecticide 10L (Inc Drum Muster)", "Viticultural Chemicals", "SST", "Insecticide"],
  ["AXIOM-PLUS-7.5", "Axiom Plus Wp Fungicide 7.5KG", "Agency Chemicals", "AIRR WHS", "Fungicide"],
  ["AZAMAX-5", "Azamax 5Lt", "Agency Chemicals", "SST", "Agricultural Chemical"],
  ["CANDO-20", "Cando (Banjo), 20L", "Agency Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["BELOUKHA-20", "Grochem Beloukha 20Lt", "Chemicals", "PSTCL", "Agricultural Chemical"],
  ["SACOA-BIOPEST-20", "Sacoa Biopest  20Lt", "Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["CAVALIER-240-5", "Cavalier 240Ec 5Lt (Oxyflurofen)", "Agency Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["CHAMP-PRILL-10", "Champ Dry Prill 10KG", "Agency Chemicals", "AGPRO", "Agricultural Chemical"],
  ["BUCKET-EZY-25", "Chemical Bucket Ezy Pour 25Lt", "Chemicals", "SILVAN", "Agricultural Chemical"],
  ["CHLORP-500-20", "Strike Out Chlorpyrifos 500 Ec Insecticide 20L", "Agency Chemicals", "AIRR WHS", "Insecticide"],
  ["CUPRICIDE-5", "Cupricide 5Lt", "Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["DELUGE-600-20", "Deluge 600 Low Foam 20Lt", "Agency Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["DIGGER-EW-10", "Digger Ew 10Lt", "Agency Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["DITHANE-20", "Dithane Rainshield Neo Tec Fungicide 20KG", "Agency Chemicals", "NUFARM", "Fungicide"],
  ["DORMEX-10", "Dormex 10Lt", "Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["DRAGON-700-2.5", "Dragon 700Wg 2.5KG", "Agency Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["DRUM-PUMP-200L", "200Lt Ezi Action Drum Pump", "Chemicals", "SILVAN", "Agricultural Chemical"],
  ["ECO-CARBPLUS-20", "Eco Carb Plus 20KG", "Agency Chemicals", "FRANKIP", "Agricultural Chemical"],
  ["POT-SILICATE-200", "Ecogrowth Potassium Silicate 200Lt", "Agency Chemicals", "AIRR WHS", "Fertiliser/Nutrient"],
  ["ENVIRODYE-B-5", "Envirodye Blue 5Lt", "Chemicals", "PSTCL", "Agricultural Chemical"],
  ["GARLON-600-5", "Garlon 600 Herbicide 5L (Inc Drum Muster)", "Agency Chemicals", "SST", "Agricultural Chemical"],
  ["GRAMOXONE-360-20", "Gramoxone 360 20Lt", "Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["GRAZON-EXT-5", "Grazon Extra Herbicide 5L (Inc Drum Muster)", "Chemicals", "SST", "Herbicide"],
  ["HALO-20", "Apparent Haloyfop 20Lt", "Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["HAMMER-400-5", "Hammer 400Ec, 5L", "Agency Chemicals", "AIRR WHS", "Herbicide"],
  ["HITMAN-20", "Hitman Soap Insecticide 20Lt", "Chemicals", "AIRR WHS", "Insecticide"],
  ["IRONMAX-PRO-400", "Ironmax Pro 400KG", "Agency Chemicals", "DE SANG", "Fertiliser/Nutrient"],
  ["KOCIDE-OPTI-5", "Kocide Opti Fungicide 5KG (Inc Drum Muster)", "Viticultural Chemicals", "SST", "Fungicide"],
  ["LIME-SULPHUR-20", "Lime Sulphur 20 LTR", "Chemicals", "AIRR WHS", "Fungicide"],
  ["METAKILL-25", "Metakill 25KG", "Chemicals", "DE SANG", "Agricultural Chemical"],
  ["PYGANIC-3.78", "Pyganic, 3.78L", "Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["RAC-BLOC-5", "Racumin Rat And Mouse Blocks 5KG", "Chemicals", "BAYER", "Bait/Rodenticide"],
  ["RIFLE-440-20", "Rifle (Pendilmethalin) 440 20Lt", "Agency Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["SIMAZINE-15", "Simazine Granules 15KG", "Chemicals", "AIRR WHS", "Herbicide"],
  ["SODAASH-25", "Soda Ash 25KG", "Chemicals", "PSTCL", "Agricultural Chemical"],
  ["STADIUM-10", "Stadium Herbicide 10Lt", "Agency Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["SURROUND-12.5", "Surround Crop Protectant 12.5KG", "Viticultural Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["SYMBIO-5", "Symbio 5Lt (Cabrio Equal)", "Agency Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["SYNERGY-ANT-200", "Synergy Pro Ant Bait, 200G", "Agency Chemicals", "PSTCL", "Bait/Rodenticide"],
  ["TOMCAT-1.8", "Tomcat Ii Blox (Red), 1.8KG", "Chemicals", "BAINBR", "Agricultural Chemical"],
  ["TOMCAT-8", "Tomcat 2 Blox 8KG", "Chemicals", "BAINBR", "Agricultural Chemical"],
  ["TOMCAT-800", "Tomcat 2 Blox 800Gm", "Chemicals", "BAINBR", "Agricultural Chemical"],
  ["TRANSCEND-25", "Transcend Molluscide & Insecticide 25KG", "Agency Chemicals", "AIRR WHS", "Insecticide"],
  ["VENOM-240-5", "Venom 240 Sc, 5L", "Agency Chemicals", "AIRR WHS", "Agricultural Chemical"],
  ["VIGILANT-240", "Vigilant Ii Herbicide 240mL", "Chemicals", "TROJAN", "Agricultural Chemical"],
  ["VIGILANT-5", "Vigilant Ii Herbicide 5Lt", "Chemicals", "TROJAN", "Agricultural Chemical"],
  ["VIVANDO-5", "Vivando Fungicide 5L", "Viticultural Chemicals", "BASF", "Fungicide"],
  ["VERSYS-1", "Basf Versys 1 Lt", "Agency Chemicals", "BASF", "Agricultural Chemical"],
  ["XVER-10", "Bainbridge Rodent Bait Blocks 10KG", "Chemicals", "BAINBR", "Bait/Rodenticide"]
];

const NORMALISE_RE = /[^a-z0-9]+/g;

function normalise(value = "") {
  return String(value).toLowerCase().replace(NORMALISE_RE, " ").trim();
}

function titleCase(value = "") {
  return String(value)
    .toLowerCase()
    .replace(/\b([a-z])/g, (m) => m.toUpperCase())
    .replace(/\bKg\b/g, "KG")
    .replace(/\bLtr\b/g, "LTR")
    .replace(/\bLt\b/g, "LT")
    .replace(/\bL\b/g, "L")
    .replace(/\bMl\b/g, "mL")
    .replace(/\bWg\b/g, "WG")
    .replace(/\bSc\b/g, "SC")
    .replace(/\bEc\b/g, "EC")
    .replace(/\bDf\b/g, "DF")
    .replace(/\bOd\b/g, "OD")
    .replace(/\bSl\b/g, "SL");
}

function uniq(values) {
  return [...new Set(values.filter(Boolean))];
}

function inferProfile(product) {
  const s = normalise(product.name);
  const profile = {
    type: product.sourceType && product.sourceType !== "Agricultural Chemical" ? product.sourceType : null,
    active: null,
    likelyUse: null,
    strengths: [],
    limitations: [],
    cautions: [],
    compatibility: null,
    ppe: null,
    storage: null,
    confirmedFromSuppliedData: [],
    aliases: []
  };

  const setType = (value) => {
    if (!profile.type || profile.type === "Agricultural Chemical") profile.type = value;
  };

  const rules = [
    {
      test: /glyphosate|roundup|weedmaster duo|biactive|concussion/,
      type: "Herbicide",
      active: "glyphosate",
      likelyUse: "broad-spectrum non-selective knockdown herbicide for emerged weeds",
      strengths: [
        "Strong fit for broad-spectrum knockdown of actively growing annual and perennial weeds.",
        "A practical go-to option where a non-selective systemic clean-up is needed before planting, around fence lines, or in the correct inter-row/non-crop situation."
      ],
      limitations: [
        "It is non-residual, so it does not stop the next flush of weeds once new germinations occur.",
        "Results are weaker on drought-stressed, dusty, frosted, waterlogged or very large/hardened weeds."
      ],
      cautions: [
        "This chemistry is non-selective and will damage or kill desirable green plants, including vines and broadleaf crops.",
        "Water quality, antagonism and timing can materially affect performance depending on the mix partner and situation."
      ]
    },
    {
      test: /glufosinate|biffo/,
      type: "Herbicide",
      active: "glufosinate",
      likelyUse: "contact/non-selective herbicide for knockdown of small actively growing weeds",
      strengths: [
        "Useful where fast brown-down is wanted and as part of glyphosate resistance-management programs.",
        "Can be a practical fit in horticulture where labelled contact activity is preferred to systemic translocation."
      ],
      limitations: [
        "Coverage is critical because this chemistry is mainly contact in its field behaviour.",
        "Regrowth can occur on large, sheltered or hardened weeds if coverage is poor."
      ],
      cautions: [
        "Avoid contact with desirable green tissue, suckers and low foliage.",
        "Do not overpromise root kill on large perennial weeds unless the current label specifically supports that use."
      ]
    },
    {
      test: /haloxyfop|haloyfop|fusilade/,
      type: "Herbicide",
      active: "haloxyfop",
      likelyUse: "selective grass herbicide for control of many grass weeds in broadleaf crops and non-crop situations",
      strengths: [
        "Strong fit for many actively growing grass weeds where the crop or use pattern allows a grass-selective option.",
        "A useful tool when broadleaf plants need to be left behind but grasses need to be removed."
      ],
      limitations: [
        "It does not control broadleaf weeds.",
        "Performance can drop away on stressed grasses and where the label-required adjuvant program is not followed."
      ],
      cautions: [
        "Adjuvant choice matters; many haloxyfop programs depend on the correct oil or wetter from the label.",
        "Resistance management is important in grass-weedy vineyards, orchards and repeated fence-line use."
      ]
    },
    {
      test: /clethodim/,
      type: "Herbicide",
      active: "clethodim",
      likelyUse: "selective post-emergent grass herbicide",
      strengths: [
        "Useful on a range of grass weeds when they are small and actively growing.",
        "Often chosen where a selective grass clean-up is needed without targeting broadleaf plants."
      ],
      limitations: [
        "It has no meaningful broadleaf weed activity.",
        "Some broadleaf herbicides can antagonise clethodim, so mix planning matters."
      ],
      cautions: [
        "Check crop safety, timing and adjuvant directions on the current label.",
        "Do not rely on it alone where grass resistance risk is already high."
      ]
    },
    {
      test: /metsulfuron|associate|agrosulfuron/,
      type: "Herbicide",
      active: "metsulfuron-methyl",
      likelyUse: "sulfonylurea herbicide mainly used for selective broadleaf weed control",
      strengths: [
        "Very effective on many small broadleaf weeds at low use rates when used in the right labelled situation.",
        "Handy where low-dose, broadleaf-selective activity is needed in the correct pasture or non-crop program."
      ],
      limitations: [
        "Mixing accuracy matters because this is a very low-dose chemistry.",
        "Residual effects and plant-back restrictions may be relevant depending on soil, rate and label use."
      ],
      cautions: [
        "Sensitive broadleaf crops and ornamentals can be badly damaged by off-target movement or sprayer contamination.",
        "Confirm the exact weed spectrum and use pattern from the current label before recommending."
      ]
    },
    {
      test: /2,4-db|buttress/,
      type: "Herbicide",
      active: "2,4-DB",
      likelyUse: "selective phenoxy herbicide used mainly for certain broadleaf weeds in legume systems",
      strengths: [
        "Useful where a phenoxy-style broadleaf option is needed in the right legume or pulse situation.",
        "Can be a practical choice when label crop safety is better than standard phenoxy options."
      ],
      limitations: [
        "Crop safety is highly use-specific and not every broadleaf crop will tolerate it.",
        "It is not a grass herbicide."
      ],
      cautions: [
        "Confirm crop species, growth stage and label situation before recommending.",
        "Treat drift risk seriously around grapes, vegetables, natives and gardens."
      ]
    },
    {
      test: /\bkamba\b|dicamba/,
      type: "Herbicide",
      active: "dicamba (and, for Kamba M, a dicamba + MCPA style broadleaf mix)",
      likelyUse: "selective broadleaf herbicide used in pasture and non-crop broadleaf weed control",
      strengths: [
        "Strong fit on many broadleaf weeds when they are small, soft and actively growing.",
        "Commonly considered for pasture broadleaf clean-up where grasses are to be left behind."
      ],
      limitations: [
        "It has no grass weed activity worth relying on.",
        "Broadleaf weed size, stress and cold conditions can materially reduce performance."
      ],
      cautions: [
        "Dicamba-style chemistry carries real drift/volatility concerns in sensitive districts such as vineyards and horticulture.",
        "Avoid temperature inversions and do not recommend it casually near grapes, vegetables, ornamentals or shelterbelts."
      ]
    },
    {
      test: /mcpa|amicide/,
      type: "Herbicide",
      active: "MCPA",
      likelyUse: "phenoxy herbicide for broadleaf weed control in the correct labelled uses",
      strengths: [
        "A practical broadleaf option in the right labelled crop or pasture situation.",
        "Often used where grasses need to be left behind while broadleaf weeds are cleaned up."
      ],
      limitations: [
        "It will not control grasses.",
        "Sensitive broadleaf crops and horticultural species can be badly damaged by drift."
      ],
      cautions: [
        "This chemistry requires careful judgement in Margaret River and other sensitive viticulture areas.",
        "Check the exact label claims and use pattern before advising."
      ]
    },
    {
      test: /garlon/,
      type: "Herbicide",
      active: "triclopyr",
      likelyUse: "systemic herbicide mainly used on woody weeds and certain broadleaf weeds",
      strengths: [
        "Good fit on woody weeds and certain brushy broadleaf species when used in the right pattern.",
        "Often useful where simple pasture broadleaf actives are not robust enough."
      ],
      limitations: [
        "It is not a general grass herbicide.",
        "Best use pattern depends on whether the label supports foliar, cut-stump, basal bark or another technique."
      ],
      cautions: [
        "Check non-target tree, vine and broadleaf crop risk carefully.",
        "Do not guess the method - confirm the exact application pattern from the label."
      ]
    },
    {
      test: /grazon/,
      type: "Herbicide",
      active: "triclopyr/picloram-style woody and broadleaf herbicide mix",
      likelyUse: "systemic herbicide mainly for woody weeds and difficult broadleaf weeds",
      strengths: [
        "Useful on harder broadleaf and woody weeds where simpler pasture actives may not be enough.",
        "A practical option where labelled woody-weed suppression is required."
      ],
      limitations: [
        "Residual behaviour and manure/compost carryover can matter depending on formulation.",
        "Not a grass herbicide."
      ],
      cautions: [
        "Picloram-style residues and sensitivity issues mean this chemistry needs cautious advice.",
        "Keep drift and residue contamination away from grapes, vegetables and other sensitive broadleaf plants."
      ]
    },
    {
      test: /paraquat|gramoxone|spray seed/,
      type: "Herbicide",
      active: "paraquat/diquat style knockdown herbicide",
      likelyUse: "fast contact knockdown herbicide for emerged weeds",
      strengths: [
        "Very rapid visible burn-down on exposed green tissue.",
        "Useful where fast contact knockdown is needed and systemic translocation is not the objective."
      ],
      limitations: [
        "Coverage is everything because contact activity does not usually clean up perennial root systems.",
        "Large or shielded weeds can regrow if spray deposition is poor."
      ],
      cautions: [
        "These products are high-hazard chemistries and should only be discussed with strict attention to label controls, PPE and training.",
        "Do not casualise handling, decanting or transport advice."
      ]
    },
    {
      test: /amitrole/,
      type: "Herbicide",
      active: "amitrole",
      likelyUse: "non-selective herbicide used in selected industrial/non-crop or specific labelled situations",
      strengths: [
        "Useful in specific label situations where amitrole is registered.",
        "Can be considered for specialised non-crop programs rather than broad general farm use."
      ],
      limitations: [
        "Use patterns are specific and should not be assumed.",
        "It is not an all-purpose substitute for glyphosate or glufosinate."
      ],
      cautions: [
        "Confirm the exact APVMA-approved use before advising.",
        "Where label fit is unclear, the right answer is to check the current label rather than guess."
      ]
    },
    {
      test: /diuron/,
      type: "Herbicide",
      active: "diuron",
      likelyUse: "residual photosystem II herbicide used in selected knockdown/residual programs",
      strengths: [
        "Useful where a residual component is required and the label situation suits the soil and crop.",
        "Can reduce later germinations after the initial knockdown in the right bare-earth or crop program."
      ],
      limitations: [
        "Residual herbicides are soil- and rainfall-dependent and can create crop safety issues if misused.",
        "It is not something to recommend casually around root zones or where label fit is uncertain."
      ],
      cautions: [
        "Check soil type, environmental restrictions, tree/vine safety and plant-back before recommending.",
        "Residual movement and runoff are real practical issues."
      ]
    },
    {
      test: /oxyfl|oxyfluorfen|cavalier|hammer|spotlight/,
      type: "Herbicide",
      active: "an oxyfluorfen/carfentrazone-style contact herbicide; the exact active still needs label confirmation from the supplied files",
      likelyUse: "contact herbicide used for selective or directed broadleaf weed suppression depending on formulation",
      strengths: [
        "Useful on small broadleaf weeds and in directed spray work where the label supports it.",
        "Can be a good tool where a fast contact result is wanted."
      ],
      limitations: [
        "Coverage matters and larger weeds get harder to clean up.",
        "These products are often not a stand-alone answer for big, hardened or perennial weeds."
      ],
      cautions: [
        "Green tissue contact can mark or damage desirable plants depending on use pattern.",
        "Because the exact active cannot be confirmed from the supplied files alone, the current label needs to be checked before any detailed recommendation."
      ]
    },
    {
      test: /pendilmethalin|pendimethalin|rifle/,
      type: "Herbicide",
      active: "pendimethalin",
      likelyUse: "pre-emergent herbicide for residual control of germinating weeds",
      strengths: [
        "Useful where a true residual pre-emergent program is needed.",
        "Can reduce pressure from future germinations when timed ahead of weed emergence."
      ],
      limitations: [
        "It is a timing product - once weeds are up, it is not the same job as a knockdown.",
        "Performance depends on soil placement, moisture/rainfall and the exact label use."
      ],
      cautions: [
        "Check crop safety, soil texture and plant-back restrictions before recommending.",
        "Residual herbicides must be matched carefully to the production system."
      ]
    },
    {
      test: /simazine/,
      type: "Herbicide",
      active: "simazine",
      likelyUse: "residual triazine herbicide for selected pre-emergent or residual weed control uses",
      strengths: [
        "Useful where a residual triazine option fits the label and the production system.",
        "Can be part of a vineyard, orchard or bare-earth program where legally and agronomically appropriate."
      ],
      limitations: [
        "Residual fit depends heavily on soil, rainfall, root zone and crop safety.",
        "It is not a general-purpose rescue knockdown on established weeds."
      ],
      cautions: [
        "Check environmental and crop safety restrictions carefully.",
        "Do not advise simazine around sensitive root zones or off-label uses."
      ]
    },
    {
      test: /bromakil/,
      type: "Herbicide",
      active: "bromacil",
      likelyUse: "longer-residual herbicide for industrial or selected non-crop weed control uses",
      strengths: [
        "Useful where extended bare-ground type residual activity is the actual objective and the label supports it.",
        "Can help reduce repeat weed germinations in the right industrial/non-crop setting."
      ],
      limitations: [
        "Residual activity can be a liability if used in the wrong place.",
        "Not suitable as a casual near-crop or root-zone herbicide."
      ],
      cautions: [
        "Check tree, vine and environmental safety carefully before recommending.",
        "If the customer is near horticulture or shelterbelts, this is a product to discuss conservatively."
      ]
    },
    {
      test: /slasher|beloukha/,
      type: "Herbicide",
      active: "a non-selective organic contact herbicide, likely pelargonic-acid style",
      likelyUse: "organic-approved/contact herbicide used to burn down small actively growing weeds",
      strengths: [
        "Fast visual burn-down on small soft weeds and suckers when coverage is good.",
        "A practical option where an organic-approved contact herbicide is specifically wanted."
      ],
      limitations: [
        "Mainly top-growth burn-down; deep-rooted or perennial weeds can regrow.",
        "Large, hardened or shielded weeds usually need follow-up work."
      ],
      cautions: [
        "Set expectations correctly - this type of product is not the same as a systemic glyphosate clean-up.",
        "Because exact label claims were not supplied, confirm crop/use details before giving detailed advice."
      ]
    },
    {
      test: /vigilant/,
      type: "Herbicide",
      active: "cut-stump/basal herbicide gel or applicator system",
      likelyUse: "targeted woody weed treatment system for cut-stump or direct application work",
      strengths: [
        "Very useful where a targeted application is preferred over broad spraying.",
        "Helps reduce drift risk when woody weeds can be treated individually."
      ],
      limitations: [
        "Not a broad-acre spray solution.",
        "Success depends on the right application technique and timing to the cut surface or target tissue."
      ],
      cautions: [
        "Check the exact use method from the current label.",
        "Where staff are unsure of technique, the safest answer is to slow down and confirm the method."
      ]
    },
    {
      test: /sulphur|thiopron|lime sulphur|ecosulphur|microthiol/,
      type: "Fungicide",
      active: "sulphur",
      likelyUse: "protectant sulphur fungicide/miticide commonly used in horticulture",
      strengths: [
        "Well-known protectant fit for diseases such as powdery mildew in the right horticultural crops.",
        "Depending on the label, it may also support mite suppression in some programs."
      ],
      limitations: [
        "It is mainly protectant rather than curative, so timing matters.",
        "Repeat coverage may be needed through growth flushes or after weathering."
      ],
      cautions: [
        "Sulphur can burn foliage in hot weather or when used too close to oil sprays.",
        "Respect label intervals around horticultural oils and check crop sensitivity."
      ]
    },
    {
      test: /copper|champ|kocide|cupricide|tribase|oxydul/,
      type: "Fungicide",
      active: "copper fungicide",
      likelyUse: "protectant copper fungicide/bactericide used in many horticultural programs",
      strengths: [
        "Broad protectant fit in disease prevention programs where copper is appropriate.",
        "Useful as a multi-site protectant and often a practical resistance-management partner."
      ],
      limitations: [
        "Generally protectant rather than curative; timing and coverage are critical.",
        "Copper load and repeated use can create crop marking or sensitivity issues."
      ],
      cautions: [
        "Check crop stage, weather and fruit/foliage sensitivity carefully.",
        "Copper use around export programs may also require residue awareness."
      ]
    },
    {
      test: /switch/,
      type: "Fungicide",
      active: "cyprodinil + fludioxonil",
      likelyUse: "specialist botrytis and fruit disease fungicide in labelled horticultural crops",
      strengths: [
        "Strong targeted fit where botrytis or bunch rot pressure is the actual issue and the label supports it.",
        "Often used in premium horticultural disease programs because it is very purpose-driven."
      ],
      limitations: [
        "It is not a generic answer to every foliar disease.",
        "Resistance management and correct timing are essential."
      ],
      cautions: [
        "Follow fungicide group rotation and crop-specific label timing.",
        "Withholding periods and export residue expectations must be checked from the current label."
      ]
    },
    {
      test: /prolectus/,
      type: "Fungicide",
      active: "fenpyrazamine",
      likelyUse: "specialist botrytis/bunch rot fungicide used in labelled horticultural crops",
      strengths: [
        "Good targeted performance where botrytis is the key disease pressure and the label fit is right.",
        "Useful as a specialist tool in a planned bunch-rot/fruit-rot program."
      ],
      limitations: [
        "Not a broad-spectrum answer for every disease in the block.",
        "Best value comes from correct timing, not from late rescue expectations."
      ],
      cautions: [
        "Use in rotation with other fungicide groups.",
        "Check exact crop use, maximum number of applications and withholding requirements from the label."
      ]
    },
    {
      test: /scala/,
      type: "Fungicide",
      active: "pyrimethanil",
      likelyUse: "fungicide used in horticulture, commonly around botrytis and some fruit rots in labelled crops",
      strengths: [
        "Practical fit in preventative disease programs where the target disease and crop are on-label.",
        "Useful where a softer horticultural disease-management option is needed."
      ],
      limitations: [
        "Best used before the disease gets away rather than after heavy establishment.",
        "Not every crop or disease fit is the same."
      ],
      cautions: [
        "Confirm the exact crop and disease from the current label.",
        "Use with a resistance-management plan rather than repeating the same group too hard."
      ]
    },
    {
      test: /ridomil/,
      type: "Fungicide",
      active: "a metalaxyl-M/mefenoxam-style oomycete fungicide; exact co-formulation needs label confirmation",
      likelyUse: "fungicide primarily associated with downy mildew, damping-off or water mould management depending on formulation",
      strengths: [
        "Useful where oomycete disease pressure is part of the problem and the formulation matches the job.",
        "Can be valuable in the right preventative program."
      ],
      limitations: [
        "It is not a broad all-disease fungicide.",
        "Exact performance depends on the formulation and target disease."
      ],
      cautions: [
        "Because the supplied files do not confirm the full formulation, check the current label before giving disease-specific claims.",
        "Resistance management still matters with oomycete-targeted chemistry."
      ]
    },
    {
      test: /miravis/,
      type: "Fungicide",
      active: "ADEPIDYN-based SDHI fungicide",
      likelyUse: "modern fungicide used in preventative disease programs in labelled crops",
      strengths: [
        "Strong modern protectant fit when matched to the labelled crop and disease.",
        "Useful where program performance and rainfastness expectations are high."
      ],
      limitations: [
        "Like other SDHIs, it is not something to run repeatedly without a group-rotation plan.",
        "It is not a generic cure-all for any disease in any crop."
      ],
      cautions: [
        "Follow resistance-management directions closely.",
        "Check crop, disease and harvest timing from the current APVMA-approved label."
      ]
    },
    {
      test: /talendo/,
      type: "Fungicide",
      active: "proquinazid",
      likelyUse: "specialist powdery mildew fungicide in labelled horticultural uses",
      strengths: [
        "Very useful where powdery mildew is the actual target and timing is preventative.",
        "A strong specialist option in vineyards and horticultural systems where labelled."
      ],
      limitations: [
        "It is a specialist powdery mildew product, not a broad-spectrum disease cure-all.",
        "Late rescue expectations should be conservative."
      ],
      cautions: [
        "Use in a resistance-management rotation.",
        "Check exact timing windows and withholding details from the current label."
      ]
    },
    {
      test: /teldor/,
      type: "Fungicide",
      active: "fenhexamid",
      likelyUse: "targeted botrytis fungicide used in many horticultural disease programs",
      strengths: [
        "Useful where botrytis bunch rot/fruit rot timing is the main concern and the crop is on-label.",
        "A practical specialist tool in quality-focused horticultural programs."
      ],
      limitations: [
        "Not broad-spectrum disease cover on its own.",
        "Repeated overuse can undermine resistance management."
      ],
      cautions: [
        "Rotate fungicide groups and check exact crop instructions from the current label.",
        "Harvest interval and residue management must be checked from the label."
      ]
    },
    {
      test: /revus/,
      type: "Fungicide",
      active: "mandipropamid",
      likelyUse: "fungicide used mainly for oomycete disease management such as downy mildew in labelled crops",
      strengths: [
        "Good preventative fit where downy mildew or related oomycete pressure is the issue and the label supports it.",
        "Useful in premium horticultural disease programs where timing is proactive."
      ],
      limitations: [
        "Not a broad-spectrum all-disease fungicide.",
        "Its value depends on matching it to the correct disease group."
      ],
      cautions: [
        "Check the current label for crop, disease and timing details.",
        "Resistance-management and interval planning still matter."
      ]
    },
    {
      test: /vivando/,
      type: "Fungicide",
      active: "metrafenone",
      likelyUse: "specialist powdery mildew fungicide used in horticultural programs",
      strengths: [
        "Strong fit where powdery mildew control is the central objective and the crop is on-label.",
        "Useful in vineyard and horticultural mildew programs where specialist chemistry is justified."
      ],
      limitations: [
        "It is not a broad-spectrum disease cleaner.",
        "Best results come from program placement and timing rather than late rescue."
      ],
      cautions: [
        "Rotate groups and check exact label timing.",
        "Do not assume crop registration - confirm it."
      ]
    },
    {
      test: /dithane/,
      type: "Fungicide",
      active: "mancozeb",
      likelyUse: "protectant multi-site fungicide used in many horticultural disease programs",
      strengths: [
        "Broad protectant fit and useful as a resistance-management partner in many programs.",
        "Often a practical backbone multi-site where preventative coverage is the objective."
      ],
      limitations: [
        "Protectant, not strongly curative - timing and coverage matter.",
        "Weathering and growth flush can shorten the practical spray interval."
      ],
      cautions: [
        "Check residue, harvest interval and crop sensitivity from the current label.",
        "Do not overstate it as a rescue curative."
      ]
    },
    {
      test: /botector|serenade|problad/,
      type: "Fungicide",
      active: "biological fungicide",
      likelyUse: "biological or reduced-residue disease management product used in integrated programs",
      strengths: [
        "Useful where residue, export or beneficial compatibility is important.",
        "Can fit well into integrated disease-management programs and softer end-of-season positions."
      ],
      limitations: [
        "Performance is usually more timing- and program-dependent than hard chemistry.",
        "Water quality, mixing order and storage can be critical for biological products."
      ],
      cautions: [
        "Follow label handling, storage and compatibility directions carefully.",
        "If the spray mix includes harsh partners, jar-test and check the label first."
      ]
    },
    {
      test: /fungicide|mildew manager|custodia|mycloss|affix|kusabi|flute|belanty|symbio|chipco|axiom|scala 600|switch|revus|prosper/,
      type: "Fungicide",
      active: null,
      likelyUse: "fungicide used in labelled crop disease management programs",
      strengths: [
        "Most value from fungicides comes from correct disease diagnosis, preventative timing and full coverage.",
        "Program placement and resistance management are usually more important than simply spraying harder."
      ],
      limitations: [
        "Fungicides differ greatly in whether they are protectant, translaminar, systemic or more curative in behaviour.",
        "Without the full label, disease-specific promises should be conservative."
      ],
      cautions: [
        "Confirm exact crop, disease, fungicide group and use pattern from the current APVMA-approved label.",
        "Where the disease diagnosis is unclear, do not overstate confidence."
      ]
    },
    {
      test: /entrust/,
      type: "Insecticide",
      active: "spinosad",
      likelyUse: "selective insecticide commonly used in horticulture, including organic-approved programs for some pests",
      strengths: [
        "Useful on a range of chewing pests where the crop and pest are on-label.",
        "A strong option where a softer fit than broad-spectrum pyrethroids is preferred."
      ],
      limitations: [
        "Coverage and pest stage still matter - large or hidden pests are harder to clean up.",
        "It is not a universal answer to every sucking insect problem."
      ],
      cautions: [
        "Check bee timing, beneficial impact and exact target pests from the current label.",
        "Do not assume organic-certification status without checking the current certification rules."
      ]
    },
    {
      test: /dipel/,
      type: "Insecticide",
      active: "Bacillus thuringiensis var. kurstaki",
      likelyUse: "biological caterpillar insecticide for small larvae",
      strengths: [
        "Very good fit on small, actively feeding caterpillars in an IPM program.",
        "Useful where beneficial preservation matters."
      ],
      limitations: [
        "Weak on larger larvae and not for non-caterpillar pests.",
        "Timing is everything - waiting too long usually gives disappointing results."
      ],
      cautions: [
        "Good coverage is essential because larvae must ingest the treated surface.",
        "Check the exact target pests and crop uses from the current label."
      ]
    },
    {
      test: /applaud/,
      type: "Insecticide",
      active: "buprofezin",
      likelyUse: "selective insect growth regulator insecticide often used for sucking pests such as scale, mealybug or whitefly depending on label",
      strengths: [
        "Useful in rotation programs and often softer on beneficials than broad-spectrum options.",
        "A practical fit where pest stage and crop use match the label."
      ],
      limitations: [
        "Not a fast broad-spectrum knockdown.",
        "Best results depend on hitting the right pest life stage."
      ],
      cautions: [
        "Confirm the exact target pest and crop from the label.",
        "Advise conservatively if the customer wants an instant clean-up result."
      ]
    },
    {
      test: /imidacloprid|spectrum 200sc|venom 240/,
      type: "Insecticide",
      active: "imidacloprid/neonicotinoid-style insecticide; exact active/formulation should be checked on the label",
      likelyUse: "systemic insecticide mainly used for sucking pests in the labelled crop or situation",
      strengths: [
        "Useful where systemic uptake and residual activity are needed in the right crop situation.",
        "Often considered for aphid/whitefly/mealybug-style problems where labelled."
      ],
      limitations: [
        "Not a cure-all for every chewing insect problem.",
        "Flowering, bee exposure and export-residue issues need thought."
      ],
      cautions: [
        "Confirm the exact active, crop and target pest from the current label.",
        "Bee safety and flowering-use restrictions must be respected."
      ]
    },
    {
      test: /movento/,
      type: "Insecticide",
      active: "spirotetramat",
      likelyUse: "systemic insecticide used for difficult sucking pests in horticulture",
      strengths: [
        "Very useful where redistribution in the plant is needed for hidden or difficult sucking pests.",
        "A strong specialist option when used with the correct adjuvant and timing."
      ],
      limitations: [
        "Not an instant contact knockdown.",
        "Program timing, plant activity and adjuvant choice materially affect outcome."
      ],
      cautions: [
        "Follow the exact label directions for adjuvant use.",
        "Confirm target pest, crop and timing rather than treating it as a generic insecticide."
      ]
    },
    {
      test: /alpha-cyp|cypermethrin|dominex|kentac|cannonade/,
      type: "Insecticide",
      active: "synthetic pyrethroid",
      likelyUse: "contact insecticide with quick knockdown of labelled pests",
      strengths: [
        "Fast visible knockdown of exposed susceptible pests.",
        "Useful where immediate contact activity is the priority."
      ],
      limitations: [
        "Broad-spectrum pyrethroids can disrupt beneficials and sometimes flare mites.",
        "Residual and pest spectrum vary by active and formulation."
      ],
      cautions: [
        "Do not overuse pyrethroids in horticulture where beneficials matter.",
        "Check bee, predator and resistance implications before recommending."
      ]
    },
    {
      test: /chlorpyrifos|strike out/,
      type: "Insecticide",
      active: "chlorpyrifos",
      likelyUse: "organophosphate insecticide for labelled pests and situations",
      strengths: [
        "Broad-spectrum activity where the use remains legally registered.",
        "Can still have a fit in specific situations if the current label supports it."
      ],
      limitations: [
        "This chemistry is heavily regulated and not a casual recommendation.",
        "Use restrictions, residues and PPE requirements are significant."
      ],
      cautions: [
        "Confirm current APVMA label status and exact legal use before recommending.",
        "If there is any doubt, slow the advice down and check the label first."
      ]
    },
    {
      test: /azamax/,
      type: "Insecticide",
      active: "azadirachtin/neem extract",
      likelyUse: "botanical insecticide used in softer/IPM-style programs",
      strengths: [
        "Useful in integrated programs where softer chemistry is preferred.",
        "A practical option where repeat coverage and lower residue pressure are part of the strategy."
      ],
      limitations: [
        "Usually not as hard and fast as broad-spectrum synthetics.",
        "Pest stage and repeat timing matter."
      ],
      cautions: [
        "Do not oversell knockdown speed.",
        "Check crop, pest and spray-interval details from the current label."
      ]
    },
    {
      test: /acelepryn/,
      type: "Insecticide",
      active: "chlorantraniliprole",
      likelyUse: "residual insecticide commonly used for caterpillars, beetles or turf pests depending on formulation",
      strengths: [
        "Good residual fit on the right labelled target pests.",
        "Useful where a longer hold is needed rather than simple knockdown."
      ],
      limitations: [
        "Not a one-product answer to every sucking pest problem.",
        "Target pest and formulation need to match."
      ],
      cautions: [
        "Confirm whether the formulation/use is turf, crop or another situation from the label.",
        "Do not assume cross-fit between formulations."
      ]
    },
    {
      test: /pyganic/,
      type: "Insecticide",
      active: "pyrethrins",
      likelyUse: "botanical contact insecticide with fast knockdown",
      strengths: [
        "Rapid contact knockdown on exposed pests.",
        "Useful where a natural-origin contact product is specifically wanted."
      ],
      limitations: [
        "Little residual activity and coverage is critical.",
        "Not every hidden pest will be reached."
      ],
      cautions: [
        "Bee and beneficial exposure still matters despite natural-origin actives.",
        "Check the exact crop and pest use from the current label."
      ]
    },
    {
      test: /hitman soap/,
      type: "Insecticide",
      active: "insecticidal soap",
      likelyUse: "contact insecticidal soap for soft-bodied pests",
      strengths: [
        "Useful softer option for exposed soft-bodied pests where coverage is good.",
        "Can fit well in integrated programs where broad-spectrum residues are not wanted."
      ],
      limitations: [
        "Limited residual activity and direct contact with the pest is needed.",
        "Heavy infestations or sheltered pests may need repeat work."
      ],
      cautions: [
        "Crop sensitivity can occur on stressed plants or in hot conditions.",
        "Check the label before mixing with other products."
      ]
    },
    {
      test: /voliam|avatar|intervene|spartan|sacoa biopest|waspjet/,
      type: "Insecticide",
      active: null,
      likelyUse: "insecticide product used for labelled insect pest control",
      strengths: [
        "Useful when matched to the actual target pest and the crop/use is on-label.",
        "Many specialist insecticides perform best when targeted properly rather than used as a general blanket solution."
      ],
      limitations: [
        "Not every insecticide covers every pest group or life stage.",
        "Without the full label, pest-specific promises should be conservative."
      ],
      cautions: [
        "Confirm the exact target pest, crop or use pattern from the current label before detailed advice.",
        "Where the active cannot be confirmed from the supplied files, say so rather than guess."
      ]
    },
    {
      test: /wetter|pulse|li700|companion|viti wet|viti-wet|hasten|uptake|betterstick|deluge|expand|migiwa|kinoprol/,
      type: "Adjuvant/Wetter",
      active: null,
      likelyUse: "spray adjuvant designed to improve wetting, spreading, penetration, retention or spray performance depending on formulation",
      strengths: [
        "Can materially improve performance where the pesticide label specifically calls for that style of adjuvant.",
        "Useful for improving coverage or penetration in the right mix."
      ],
      limitations: [
        "The wrong adjuvant can reduce crop safety, reduce performance or create compatibility issues.",
        "Adjuvants are not automatically interchangeable."
      ],
      cautions: [
        "Always follow the pesticide label if it nominates a specific adjuvant type or rate.",
        "Jar-test unfamiliar mixes, especially with oils, coppers, sulphur, biologicals or suspension concentrates."
      ]
    },
    {
      test: /horti oil|summer oil|nexus canola oil|eco oil/,
      type: "Adjuvant/Wetter",
      active: "spray oil",
      likelyUse: "spray oil used as an adjuvant and/or for suppression of certain pests depending on the label",
      strengths: [
        "Useful for improving coverage and can help with certain insect and mite programs where labelled.",
        "A practical horticultural support input when oil is specifically required by the program."
      ],
      limitations: [
        "Crop safety depends heavily on timing, temperature, plant stress and the exact mix partner.",
        "It is not a free substitute for every wetter or penetrant."
      ],
      cautions: [
        "Oil and sulphur timing is critical - do not use them too close together unless the label clearly allows it.",
        "Hot-weather crop safety is a real practical issue."
      ]
    },
    {
      test: /primabuff/,
      type: "Adjuvant/Wetter",
      active: "buffering / acidifying adjuvant",
      likelyUse: "water-conditioning or buffering adjuvant used to improve spray-water quality",
      strengths: [
        "Useful where spray-water pH or hardness is compromising performance.",
        "Can help stabilise some chemistries when the water source is challenging."
      ],
      limitations: [
        "Benefit depends on the chemistry being used - not every product needs acidification or buffering.",
        "Chasing a target pH without understanding the chemistry can create problems."
      ],
      cautions: [
        "Check the pesticide label and, where relevant, the spray-water pH target before use.",
        "Do not acidify blindly, especially with products that can become unstable or hazardous."
      ]
    },
    {
      test: /foamex/,
      type: "Adjuvant/Wetter",
      active: "defoamer",
      likelyUse: "defoamer used to reduce foam in spray tanks",
      strengths: [
        "Useful operational product when spray tanks are frothing badly during filling.",
        "Can help improve practical filling speed and reduce mess."
      ],
      limitations: [
        "It is not a pesticidal active and not a performance adjuvant in its own right.",
        "Overuse is unnecessary and may complicate tank behaviour."
      ],
      cautions: [
        "Use only as directed and keep separate from actual crop-protection recommendations.",
        "If the customer wants weed, insect or disease control, this is not the answer."
      ]
    },
    {
      test: /all clear|sprayseal|gelseal|tracker|envirodye|foamex|dye/,
      type: "Agricultural Chemical",
      active: null,
      likelyUse: "support product used for spray-tank cleaning, sealing, marking or dyeing rather than direct pest control",
      strengths: [
        "Useful support input where the job is decontamination, line marking, foam generation or dyeing.",
        "Can improve practical spray operations and traceability rather than pest control."
      ],
      limitations: [
        "Not itself a crop-protection active.",
        "Performance questions should focus on the operational task, not on weed/insect/disease claims."
      ],
      cautions: [
        "Check material compatibility and PPE from the label/SDS.",
        "Keep support products clearly separated from active crop-protection advice."
      ]
    },
    {
      test: /fulvic|molytrac|potassium silicate|ecogrowth|citran|eco carb plus|eco carb|champ dry prill/,
      type: "Fertiliser/Nutrient",
      active: null,
      likelyUse: "foliar nutrient, biostimulant or crop-input support product depending on formulation",
      strengths: [
        "Useful where the product analysis and crop fit genuinely match the nutritional need.",
        "Can support crop programs where a specific foliar nutrient or silicon/potassium-type input is wanted."
      ],
      limitations: [
        "These products are not substitutes for a full fertility plan or for confirmed deficiency diagnosis.",
        "Benefit depends on actual need, timing and compatibility."
      ],
      cautions: [
        "Check analysis, compatibility and leaf burn risk before mixing with other products.",
        "If deficiency is not confirmed, advice should stay conservative."
      ]
    },
    {
      test: /rodent|racumin|broma|tomcat|blox/,
      type: "Bait/Rodenticide",
      active: null,
      likelyUse: "rodent bait for rats and mice in rural or storage situations",
      strengths: [
        "Useful where rodent activity is confirmed and bait placement can be managed properly.",
        "Can be effective around sheds, storage and infrastructure when integrated with sanitation and exclusion."
      ],
      limitations: [
        "Competing feed sources and reinvasion reduce bait performance.",
        "Baiting alone will not fix a poor hygiene/exclusion problem."
      ],
      cautions: [
        "Keep away from children, pets, wildlife and livestock.",
        "Follow label directions on bait stations, carcass collection and secondary-poisoning risk."
      ]
    },
    {
      test: /snail|slug|metarex|ironmax|metakill|suscon green|eco sheild|eco shield|transcend molluscide/,
      type: "Bait/Rodenticide",
      active: null,
      likelyUse: "snail and slug bait for mollusc control",
      strengths: [
        "Useful where baiting is timed ahead of crop or pasture damage and pellets stay attractive in the field.",
        "Can be a practical management tool when environmental conditions favour snail or slug movement."
      ],
      limitations: [
        "Field performance depends on bait quality, weather, pellet life and actual pest pressure.",
        "Large outbreaks usually need timing and repeat strategy, not just one casual spread."
      ],
      cautions: [
        "Check pet, livestock and wildlife safety directions carefully.",
        "Do not confuse mollusc baits with general insecticides."
      ]
    },
    {
      test: /ant bait|vanquish|synergy pro ant/,
      type: "Bait/Rodenticide",
      active: null,
      likelyUse: "ant bait product for targeted ant management",
      strengths: [
        "Useful where ants are actively foraging and bait transfer back to the colony is the objective.",
        "Often better than direct contact sprays where colony suppression is wanted."
      ],
      limitations: [
        "Results are not always immediate because the bait often works through delayed transfer.",
        "Direct contamination of the bait with other sprays can reduce acceptance."
      ],
      cautions: [
        "Place and manage bait strictly according to the label.",
        "Keep away from non-target animals and food-handling areas unless specifically allowed by the label."
      ]
    },
    {
      test: /rabbait|bunny bait|1080/,
      type: "Bait/Rodenticide",
      active: null,
      likelyUse: "rabbit bait product for vertebrate pest control",
      strengths: [
        "Used in formal vertebrate pest control programs where legal authority and baiting rules are met.",
        "Can be an effective part of larger rabbit-management programs when carried out correctly."
      ],
      limitations: [
        "This is not general-use advice chemistry.",
        "Success depends on legal compliance, baiting quality and coordinated control, not just product choice."
      ],
      cautions: [
        "In WA this area is highly regulated - user authorisation, storage, transport and use rules must be confirmed before any recommendation.",
        "If staff are not accredited or sure, escalate rather than improvise."
      ]
    },
    {
      test: /hypochlorite|chlorine|hydrochloric acid|sulphuric acid|alcohol e 70|fumitoxin|soda ash/,
      type: "Disinfectant/Cleaner",
      active: null,
      likelyUse: "industrial/disinfection/water-treatment chemical rather than a field crop-protection spray",
      strengths: [
        "Useful for cleaning, sanitising, water treatment or other industrial support tasks where appropriate.",
        "Can be important in packhouse, hygiene or maintenance contexts."
      ],
      limitations: [
        "These products are generally not a substitute for field herbicide, fungicide or insecticide advice.",
        "Handling risk can be significant."
      ],
      cautions: [
        "Strict PPE, ventilation and chemical-segregation rules apply.",
        "Never assume compatibility - for example acids and hypochlorite products can generate dangerous gas if mixed."
      ]
    },
    {
      test: /jug|bucket|drum pump|spanner|test papers/,
      type: "Equipment",
      active: null,
      likelyUse: "equipment or measuring accessory rather than a chemical active",
      strengths: [
        "Supports safe measuring, transfer, calibration and spray setup.",
        "Useful for reducing practical handling errors."
      ],
      limitations: [
        "Not itself a crop-protection product.",
        "Advice should focus on safe use and contamination avoidance rather than efficacy."
      ],
      cautions: [
        "Keep measuring equipment clean and, where practical, dedicated to agricultural chemicals.",
        "Avoid cross-contamination between herbicides and sensitive horticultural sprays."
      ]
    }
  ];

  const matched = rules.find((rule) => rule.test.test(s));
  if (matched) {
    setType(matched.type);
    profile.active = matched.active || null;
    profile.likelyUse = matched.likelyUse || null;
    profile.strengths = matched.strengths || [];
    profile.limitations = matched.limitations || [];
    profile.cautions = matched.cautions || [];
  }

  if (!profile.type) profile.type = product.sourceType || "Agricultural Chemical";

  if (!profile.likelyUse) {
    if (profile.type === "Herbicide") profile.likelyUse = "herbicide used for labelled weed control";
    if (profile.type === "Fungicide") profile.likelyUse = "fungicide used for labelled disease management";
    if (profile.type === "Insecticide") profile.likelyUse = "insecticide used for labelled pest control";
    if (profile.type === "Adjuvant/Wetter") profile.likelyUse = "spray adjuvant or support product used to improve spray performance";
    if (profile.type === "Bait/Rodenticide") profile.likelyUse = "bait product used for target pest control in the labelled situation";
    if (profile.type === "Disinfectant/Cleaner") profile.likelyUse = "cleaning, disinfection or support chemical rather than a paddock spray active";
    if (profile.type === "Fertiliser/Nutrient") profile.likelyUse = "nutritional or support input used in crop programs";
    if (profile.type === "Equipment") profile.likelyUse = "support equipment rather than a crop-protection active";
    if (!profile.likelyUse) profile.likelyUse = "agricultural support product; the supplied files do not confirm the exact active or label claims";
  }

  if (["Herbicide", "Fungicide", "Insecticide", "Adjuvant/Wetter", "Fertiliser/Nutrient", "Agricultural Chemical", "Disinfectant/Cleaner"].includes(profile.type)) {
    profile.ppe = "Minimum PPE and handling directions depend on the current APVMA-approved label and SDS. As a practical baseline, handle concentrates carefully, avoid skin and eye exposure, and use the exact PPE listed on the label.";
    profile.storage = "Store in the original, closed container out of sun and weather, away from food, feed and seed, and according to the label and SDS. Protect temperature-sensitive products from excessive heat and, where relevant, frost.";
    profile.compatibility = "Do not assume compatibility from product class alone. Check the current label and SDS, follow mixing order, and jar-test unfamiliar mixes, especially with oils, coppers, sulphur, biologicals or hard-water-sensitive products.";
  } else if (profile.type === "Bait/Rodenticide") {
    profile.ppe = "Handle bait products carefully, avoid contamination of feed and water, and follow the exact PPE and handling directions on the current label and SDS.";
    profile.storage = "Store securely in the original, closed container, away from children, pets, livestock, feed and foodstuffs, exactly as directed on the label and SDS.";
    profile.compatibility = "These products are generally used as stand-alone baits rather than tank-mix products. Follow baiting directions and keep them separate from feed and non-target access.";
  } else if (profile.type === "Equipment") {
    profile.ppe = "Use cleanly and safely, and avoid cross-contamination between chemical groups.";
    profile.storage = "Store clean and dry, and keep dedicated measuring equipment for agricultural chemicals where practical.";
    profile.compatibility = "Not applicable as a tank-mix active product.";
  }

  if (profile.active) profile.confirmedFromSuppliedData.push(`Product name indicates active/chemistry: ${profile.active}.`);
  if (product.category) profile.confirmedFromSuppliedData.push(`Category supplied: ${product.category}.`);
  if (product.supplier) profile.confirmedFromSuppliedData.push(`Supplier supplied: ${product.supplier}.`);
  if (!profile.active) profile.confirmedFromSuppliedData.push("Exact active constituent and exact label claims were not fully supplied, so detailed rate/claim advice must be confirmed from the current label.");

  const aliasTokens = uniq(
    normalise(product.name)
      .split(" ")
      .filter((token) => token.length > 2)
  );
  profile.aliases = uniq([
    product.code.toLowerCase(),
    product.supplier.toLowerCase(),
    ...(profile.active ? normalise(profile.active).split(" ") : []),
    ...aliasTokens
  ]).slice(0, 20);

  return profile;
}

function buildDescription(product, profile) {
  const activeText = profile.active ? ` The supplied product name strongly suggests the chemistry is ${profile.active}.` : "";
  const certaintyText = profile.active
    ? ""
    : " The supplied files do not fully confirm the exact active constituent, so any detailed label claims still need checking.";
  return `${product.name} is a ${profile.type.toLowerCase()} product used in Australian rural and horticultural situations for ${profile.likelyUse}.${activeText}${certaintyText}`;
}

function qa(question, answer, keywords = []) {
  return { question, answer, keywords };
}

function buildQuestions(product, profile) {
  const baseTail = ` ${DISCLAIMER}`;
  const activeLabel = profile.active ? ` Based on the supplied product name, the chemistry appears to be ${profile.active}.` : " The exact active constituent cannot be confirmed from the supplied files alone.";
  const type = profile.type;

  if (type === "Herbicide") {
    return [
      qa(
        "What is this product mainly for?",
        `${product.name} is mainly for weed control where a ${profile.likelyUse} fits the job.${activeLabel} In practice, the key first step is to identify whether the customer needs selective or non-selective control, knockdown only, or residual activity before giving detailed advice.${baseTail}`,
        ["use", "main use", "what is it for", "weed", "control"]
      ),
      qa(
        "What sort of weeds is it likely to suit?",
        profile.active && /glyphosate/.test(profile.active)
          ? `On the supplied data, this is a glyphosate product, so it is generally suited to broad-spectrum control of many annual and perennial grasses and broadleaf weeds once they have emerged and are actively growing. It is not a residual pre-emergent, and it is not selective to desirable green plants.${baseTail}`
          : profile.active && /glufosinate/.test(profile.active)
          ? `On the supplied data, this appears to be a glufosinate product, so it is generally suited to knockdown of small, actively growing emerged weeds where good coverage can be achieved. It is mainly contact in field behaviour, so larger or hardened weeds may need follow-up strategy.${baseTail}`
          : profile.active && /haloxyfop|clethodim/.test(profile.active)
          ? `On the supplied data, this appears to be a grass-selective herbicide, so it is generally aimed at grass weeds rather than broadleaf weeds. It is most useful when the customer specifically wants to remove grasses while keeping a broadleaf crop or other broadleaf plants safe under the label.${baseTail}`
          : profile.active && /metsulfuron|2,4-DB|MCPA|dicamba/.test(profile.active)
          ? `On the supplied data, this appears to be a selective broadleaf-style herbicide, so it is generally aimed at broadleaf weeds in the right labelled situation. It should not be sold as a grass herbicide, and drift sensitivity around grapes and horticulture is a major practical issue in Margaret River.${baseTail}`
          : profile.active && /pendimethalin|simazine|diuron|bromacil/.test(profile.active)
          ? `On the supplied data, this appears to have a residual/pre-emergent fit, so it is more about stopping new germinations in the right labelled soil and crop situation than simply burning down large established weeds. Soil type, rainfall and crop safety need to be checked carefully.${baseTail}`
          : `The supplied files support that this is a herbicide, but they do not fully confirm the exact weed spectrum. The right answer is to check the current label for the exact weeds, crop or non-crop situation, and whether the product is selective, non-selective, contact, systemic or residual.${baseTail}`,
        ["weeds", "targets", "capeweed", "grass", "broadleaf", "suit"]
      ),
      qa(
        "What are the main strengths and limitations?",
        `${profile.strengths.join(" ")} ${profile.limitations.join(" ")}${baseTail}`,
        ["strength", "limitation", "good", "bad", "best", "weakness"]
      ),
      qa(
        "Anything important to warn the customer about?",
        `${profile.cautions.join(" ")} Do not invent rates, withholding periods or off-label uses; those must come from the current APVMA-approved label.${baseTail}`,
        ["warning", "caution", "safe", "drift", "damage", "risk"]
      ),
      qa(
        "What about mixing, adjuvants and compatibility?",
        `${profile.compatibility} If the product relies on a particular oil, wetter or water-conditioning adjuvant, follow the label exactly rather than substituting by habit.${baseTail}`,
        ["mix", "mixing", "compatibility", "adjuvant", "oil", "wetter"]
      ),
      qa(
        "What should we say about handling and storage?",
        `${profile.ppe} ${profile.storage}${baseTail}`,
        ["ppe", "storage", "handle", "handling", "store"]
      )
    ];
  }

  if (type === "Fungicide") {
    return [
      qa(
        "What is this product mainly for?",
        `${product.name} is mainly for disease management where a ${profile.likelyUse} fits the crop and disease program.${activeLabel} In practical terms, fungicides work best when the disease has been diagnosed properly and the spray is timed before pressure gets away.${baseTail}`,
        ["use", "disease", "main use", "what is it for"]
      ),
      qa(
        "What diseases is it likely to suit?",
        profile.active && /sulphur/.test(profile.active)
          ? `On the supplied data, this is a sulphur product, which is typically used as a protectant option around powdery mildew-style programs in horticulture and may also assist with some mite suppression where the label supports that use. Heat and oil timing are major practical cautions.${baseTail}`
          : profile.active && /copper/.test(profile.active)
          ? `On the supplied data, this is a copper fungicide, which is generally used as a broad protectant bactericide/fungicide in the right horticultural crops. It is usually more about prevention than cure, and crop sensitivity or marking must be considered.${baseTail}`
          : /switch|prolectus|teldor/.test(normalise(product.name))
          ? `The supplied product name places this in the specialist botrytis/bunch rot space rather than a generic all-disease role. It should be discussed as a targeted fungicide to be used in the right crop and timing window, not as a broad cure-all.${baseTail}`
          : /revus|ridomil/.test(normalise(product.name))
          ? `The supplied product name suggests a fit around oomycete diseases such as downy mildew or related problems, but the exact crop and disease claims need to be confirmed from the current label.${baseTail}`
          : /miravis|vivando|talendo/.test(normalise(product.name))
          ? `The supplied product name suggests a specialist premium horticultural fungicide, typically used in a planned preventative program. Exact crop and disease claims still need to be checked from the current label.${baseTail}`
          : `The supplied files support that this is a fungicide, but the exact crop and disease claims are not fully supplied. The safest advice is to confirm the current label before promising control of a specific disease.${baseTail}`,
        ["disease", "powdery mildew", "downy", "botrytis", "what does it control"]
      ),
      qa(
        "How should we talk about strengths and limitations?",
        `${profile.strengths.join(" ")} ${profile.limitations.join(" ")} In practical shop advice, the biggest mistake is selling a fungicide as a rescue treatment when it is really best used protectantly.${baseTail}`,
        ["strength", "limitation", "good", "bad", "curative", "protectant"]
      ),
      qa(
        "Anything important to warn the customer about?",
        `${profile.cautions.join(" ")} Also check fungicide group rotation, export-residue expectations, withholding periods and crop safety from the current label before final recommendation.${baseTail}`,
        ["warning", "caution", "resistance", "whp", "phi", "export"]
      ),
      qa(
        "What about compatibility, oils and tank mixing?",
        `${profile.compatibility} As a practical rule, be especially careful with oils, sulphur, coppers and biological products because compatibility and crop safety can change quickly.${baseTail}`,
        ["mix", "compatibility", "oil", "tank mix", "adjuvant"]
      ),
      qa(
        "What should we say about handling and storage?",
        `${profile.ppe} ${profile.storage}${baseTail}`,
        ["ppe", "storage", "handle"]
      )
    ];
  }

  if (type === "Insecticide") {
    return [
      qa(
        "What is this product mainly for?",
        `${product.name} is mainly for insect or mite management where a ${profile.likelyUse} fits the target pest and labelled crop or use pattern.${activeLabel} In practical terms, getting the pest correctly identified matters more than just reaching for any insecticide.${baseTail}`,
        ["use", "pest", "main use", "what is it for"]
      ),
      qa(
        "What pests is it likely to suit?",
        /dipel/.test(normalise(product.name))
          ? `This is positioned as a caterpillar product for small larvae, not a general insecticide for everything. If the customer is chasing aphids, mealybug or mites, it is probably the wrong starting point.${baseTail}`
          : /movento/.test(normalise(product.name))
          ? `This product sits in the specialist sucking-pest space, especially where movement within the plant is useful. It is not a simple instant contact knockdown chemistry.${baseTail}`
          : profile.active && /synthetic pyrethroid|pyrethrins|chlorpyrifos/.test(profile.active)
          ? `This chemistry is generally discussed as a contact/broad-spectrum insecticide for labelled pests, but exact pest spectrum still needs to come from the current label. Broad-spectrum activity can bring beneficial and resistance trade-offs.${baseTail}`
          : profile.active && /imidacloprid|neonicotinoid/.test(profile.active)
          ? `This chemistry is generally discussed around sucking pests in the right labelled crop situation. Bee safety, flowering timing and residue considerations still need checking from the current label.${baseTail}`
          : `The supplied files support that this is an insecticide, but they do not fully confirm the exact pest spectrum. The safest advice is to identify the target pest first, then confirm that pest is on the current label.${baseTail}`,
        ["pest", "target", "aphid", "caterpillar", "whitefly", "mites"]
      ),
      qa(
        "What are the main strengths and limitations?",
        `${profile.strengths.join(" ")} ${profile.limitations.join(" ")}${baseTail}`,
        ["strength", "limitation", "good", "bad"]
      ),
      qa(
        "Anything important to warn the customer about?",
        `${profile.cautions.join(" ")} Also check bee safety, beneficial impact, withholding periods and export requirements from the current label before final advice.${baseTail}`,
        ["warning", "caution", "bee", "beneficial", "residue", "whp"]
      ),
      qa(
        "What about compatibility and adjuvants?",
        `${profile.compatibility} Where the product depends on a specific oil or wetter, the label should drive the recommendation rather than guesswork.${baseTail}`,
        ["mix", "compatibility", "oil", "wetter", "adjuvant"]
      ),
      qa(
        "What should we say about handling and storage?",
        `${profile.ppe} ${profile.storage}${baseTail}`,
        ["ppe", "storage", "handle"]
      )
    ];
  }

  if (type === "Adjuvant/Wetter") {
    return [
      qa(
        "What is this product mainly for?",
        `${product.name} is not the primary pesticide active - it is mainly used as ${profile.likelyUse}. The practical role is to help the main spray work better when the label actually calls for that style of adjuvant.${baseTail}`,
        ["use", "what is it for", "adjuvant", "wetter"]
      ),
      qa(
        "When is it likely to help?",
        `${profile.strengths.join(" ")} In practical terms, it helps most when the pesticide label specifically requires that type of wetter, penetrant, oil or water conditioner.${baseTail}`,
        ["help", "when to use", "what does it do"]
      ),
      qa(
        "What are the main limitations or cautions?",
        `${profile.limitations.join(" ")} ${profile.cautions.join(" ")}${baseTail}`,
        ["limitation", "caution", "warning", "safe"]
      ),
      qa(
        "Can it be mixed with other products?",
        `${profile.compatibility} This is exactly the sort of product where a quick jar test can save a lot of trouble.${baseTail}`,
        ["mix", "compatibility", "jar test"]
      ),
      qa(
        "What should we say about handling and storage?",
        `${profile.ppe} ${profile.storage}${baseTail}`,
        ["ppe", "storage", "handle"]
      )
    ];
  }

  if (type === "Bait/Rodenticide") {
    return [
      qa(
        "What is this product mainly for?",
        `${product.name} is mainly for ${profile.likelyUse}. In practical terms, bait products succeed when the target pest is confirmed, bait placement is right, and non-target access is controlled.${baseTail}`,
        ["use", "what is it for", "bait"]
      ),
      qa(
        "What are the main strengths and limitations?",
        `${profile.strengths.join(" ")} ${profile.limitations.join(" ")}${baseTail}`,
        ["strength", "limitation", "good", "bad"]
      ),
      qa(
        "Anything important to warn the customer about?",
        `${profile.cautions.join(" ")} Where the product is a vertebrate pest bait, WA legal controls and user authorisations may be critical.${baseTail}`,
        ["warning", "caution", "pets", "livestock", "legal"]
      ),
      qa(
        "Can it be mixed or used with spray chemicals?",
        `${profile.compatibility}${baseTail}`,
        ["mix", "compatibility"]
      ),
      qa(
        "What should we say about handling and storage?",
        `${profile.ppe} ${profile.storage}${baseTail}`,
        ["ppe", "storage", "handle"]
      )
    ];
  }

  if (type === "Disinfectant/Cleaner") {
    return [
      qa(
        "What is this product mainly for?",
        `${product.name} is best treated as ${profile.likelyUse}. It should not automatically be discussed as a paddock herbicide, fungicide or insecticide just because it is sold through the rural counter.${baseTail}`,
        ["use", "what is it for", "clean", "disinfect"]
      ),
      qa(
        "What are the main strengths and limitations?",
        `${profile.strengths.join(" ")} ${profile.limitations.join(" ")}${baseTail}`,
        ["strength", "limitation"]
      ),
      qa(
        "Anything important to warn the customer about?",
        `${profile.cautions.join(" ")} If the customer is talking about mixing it with another cleaner or sanitiser, tell them to stop and check the SDS/label first.${baseTail}`,
        ["warning", "danger", "mix", "gas", "acid"]
      ),
      qa(
        "What should we say about compatibility?",
        `${profile.compatibility}${baseTail}`,
        ["compatibility", "mix"]
      ),
      qa(
        "What should we say about handling and storage?",
        `${profile.ppe} ${profile.storage}${baseTail}`,
        ["ppe", "storage", "handle"]
      )
    ];
  }

  if (type === "Fertiliser/Nutrient") {
    return [
      qa(
        "What is this product mainly for?",
        `${product.name} is mainly for ${profile.likelyUse} rather than direct pest control. In practical advice, these products should be matched to an actual nutritional or crop-support need.${baseTail}`,
        ["use", "nutrition", "what is it for"]
      ),
      qa(
        "What are the main strengths and limitations?",
        `${profile.strengths.join(" ")} ${profile.limitations.join(" ")}${baseTail}`,
        ["strength", "limitation"]
      ),
      qa(
        "Anything important to warn the customer about?",
        `${profile.cautions.join(" ")} Do not turn a support input into a miracle claim; if deficiency or need is not clear, keep the advice conservative.${baseTail}`,
        ["warning", "caution", "burn", "mix"]
      ),
      qa(
        "What about compatibility and tank mixing?",
        `${profile.compatibility}${baseTail}`,
        ["mix", "compatibility"]
      ),
      qa(
        "What should we say about handling and storage?",
        `${profile.ppe} ${profile.storage}${baseTail}`,
        ["ppe", "storage", "handle"]
      )
    ];
  }

  if (type === "Equipment") {
    return [
      qa(
        "What is this item for?",
        `${product.name} is support equipment rather than a pesticide active. It is used to help measure, transfer, calibrate or handle products more safely and accurately.${baseTail}`,
        ["use", "what is it for"]
      ),
      qa(
        "Any practical strengths or limitations?",
        `${profile.strengths.join(" ")} ${profile.limitations.join(" ")}${baseTail}`,
        ["strength", "limitation"]
      ),
      qa(
        "Anything important to warn the customer about?",
        `${profile.cautions.join(" ")}${baseTail}`,
        ["warning", "caution"]
      ),
      qa(
        "What about compatibility?",
        `${profile.compatibility}${baseTail}`,
        ["compatibility", "mix"]
      ),
      qa(
        "What should we say about handling and storage?",
        `${profile.ppe} ${profile.storage}${baseTail}`,
        ["ppe", "storage", "handle"]
      )
    ];
  }

  return [
    qa(
      "What is this product for?",
      `${product.name} is an agricultural support product, but the supplied files do not fully confirm the exact active constituent or full label claims. Treat it as a product that needs the current label and SDS checked before detailed recommendation.${baseTail}`,
      ["use", "what is it for"]
    ),
    qa(
      "What should we be careful about?",
      `${profile.cautions.join(" ") || "Because the supplied files do not fully confirm the exact chemistry, avoid detailed rate, withholding period or off-label advice until the current label has been checked."}${baseTail}`,
      ["warning", "caution"]
    ),
    qa(
      "What about compatibility, handling and storage?",
      `${profile.compatibility} ${profile.ppe} ${profile.storage}${baseTail}`,
      ["compatibility", "handling", "storage", "ppe"]
    )
  ];
}

function buildProduct(raw) {
  const [code, name, category, supplier, sourceType] = raw;
  const product = {
    id: code,
    code,
    name: titleCase(name),
    category: titleCase(category),
    supplier: String(supplier || "").toUpperCase(),
    sourceType,
  };
  const profile = inferProfile(product);
  const questions = buildQuestions(product, profile);
  const searchTerms = uniq([
    product.code,
    product.name,
    product.category,
    product.supplier,
    profile.type,
    profile.active,
    profile.likelyUse,
    ...profile.aliases
  ]).join(" | ");
  return {
    ...product,
    productType: profile.type,
    activeConstituentHint: profile.active,
    likelyUse: profile.likelyUse,
    description: buildDescription(product, profile),
    strengths: profile.strengths,
    limitations: profile.limitations,
    cautions: profile.cautions,
    compatibility: profile.compatibility,
    ppe: profile.ppe,
    storage: profile.storage,
    confirmedFromSuppliedData: profile.confirmedFromSuppliedData,
    aliases: profile.aliases,
    questions,
    disclaimer: DISCLAIMER,
    searchTerms,
    searchable: normalise(searchTerms)
  };
}

export const products = RAW_PRODUCTS.map(buildProduct);

const productMap = new Map(products.map((product) => [product.id.toLowerCase(), product]));
const nameMap = new Map(products.map((product) => [normalise(product.name), product]));

function scoreProduct(product, query) {
  const q = normalise(query);
  if (!q) return 0;
  let score = 0;
  const code = product.code.toLowerCase();
  const name = normalise(product.name);
  const category = normalise(product.category);
  const supplier = normalise(product.supplier);
  const productType = normalise(product.productType || "");
  const active = normalise(product.activeConstituentHint || "");

  if (code === q) score += 100;
  if (name === q) score += 90;
  if (code.startsWith(q)) score += 70;
  if (name.startsWith(q)) score += 60;
  if (product.aliases.some((alias) => alias.startsWith(q))) score += 55;
  if (active && active.includes(q)) score += 40;
  if (product.searchable.includes(q)) score += 30;
  if (category.includes(q)) score += 20;
  if (supplier.includes(q)) score += 15;
  if (productType.includes(q)) score += 15;

  const parts = q.split(" ").filter(Boolean);
  score += parts.reduce((sum, part) => sum + (product.searchable.includes(part) ? 5 : 0), 0);
  return score;
}

export function getAllProducts() {
  return products;
}

export function getProductById(id) {
  if (!id) return null;
  return productMap.get(String(id).toLowerCase()) || null;
}

export function getProductByName(name) {
  if (!name) return null;
  const direct = nameMap.get(normalise(name));
  if (direct) return direct;
  return searchProducts(name, 1)[0] || null;
}

export function searchProducts(query, limit = 25) {
  const q = normalise(query);
  if (!q) return products.slice(0, limit);
  return products
    .map((product) => [product, scoreProduct(product, q)])
    .filter(([, score]) => score > 0)
    .sort((a, b) => b[1] - a[1] || a[0].name.localeCompare(b[0].name))
    .slice(0, limit)
    .map(([product]) => product);
}

export function getPredictiveSuggestions(query, limit = 8) {
  const q = normalise(query);
  if (!q) return products.slice(0, limit).map((product) => ({
    id: product.id,
    label: product.name,
    code: product.code,
    category: product.category,
    supplier: product.supplier
  }));
  return searchProducts(q, limit).map((product) => ({
    id: product.id,
    label: product.name,
    code: product.code,
    category: product.category,
    supplier: product.supplier
  }));
}

export function answerProductQuestion(productId, question) {
  const product = getProductById(productId) || getProductByName(productId);
  if (!product) return null;
  const q = normalise(question);
  if (!q) return null;

  const direct = product.questions.find((item) => normalise(item.question) === q);
  if (direct) {
    return {
      productId: product.id,
      productName: product.name,
      question: direct.question,
      answer: direct.answer,
      disclaimer: product.disclaimer
    };
  }

  const best = product.questions
    .map((item) => {
      const hay = normalise(`${item.question} ${item.answer} ${(item.keywords || []).join(" ")}`);
      let score = 0;
      if (hay.includes(q)) score += 20;
      q.split(" ").filter(Boolean).forEach((part) => {
        if (hay.includes(part)) score += 5;
      });
      return { item, score };
    })
    .sort((a, b) => b.score - a.score)[0];

  if (!best || best.score === 0) {
    return {
      productId: product.id,
      productName: product.name,
      question,
      answer: `I cannot confirm a specific answer to "${question}" from the supplied data alone for ${product.name}. The safe next step is to check the current product label, SDS and exact APVMA-approved use pattern before advising further. ${DISCLAIMER}`,
      disclaimer: product.disclaimer
    };
  }

  return {
    productId: product.id,
    productName: product.name,
    question: best.item.question,
    answer: best.item.answer,
    disclaimer: product.disclaimer
  };
}

export function searchAllKnowledge(query, limit = 50) {
  const q = normalise(query);
  if (!q) return [];
  const results = [];
  for (const product of products) {
    const productScore = scoreProduct(product, q);
    if (productScore > 0) {
      results.push({
        type: "product",
        productId: product.id,
        productName: product.name,
        score: productScore,
        snippet: product.description
      });
    }
    for (const item of product.questions) {
      const hay = normalise(`${item.question} ${item.answer} ${(item.keywords || []).join(" ")}`);
      let score = 0;
      if (hay.includes(q)) score += 20;
      q.split(" ").filter(Boolean).forEach((part) => {
        if (hay.includes(part)) score += 5;
      });
      if (score > 0) {
        results.push({
          type: "question",
          productId: product.id,
          productName: product.name,
          score,
          question: item.question,
          answer: item.answer,
          snippet: item.answer
        });
      }
    }
  }
  return results
    .sort((a, b) => b.score - a.score || a.productName.localeCompare(b.productName))
    .slice(0, limit);
}

export function formatCustomerFacingAnswer(productId, question) {
  const result = answerProductQuestion(productId, question);
  if (!result) return null;
  return {
    ...result,
    formatted: `${result.productName}\n\nQ: ${result.question}\nA: ${result.answer}`
  };
}

export default {
  DISCLAIMER,
  products,
  getAllProducts,
  getProductById,
  getProductByName,
  searchProducts,
  getPredictiveSuggestions,
  answerProductQuestion,
  searchAllKnowledge,
  formatCustomerFacingAnswer
};
