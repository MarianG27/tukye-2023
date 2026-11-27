# Descarcă local fotografiile folosite în prezentare (opțional).
# Rulare din folderul turkey-earthquake:
#   powershell -ExecutionPolicy Bypass -File assets\images\download-images.ps1
# Apoi, în js/data.js, setează: const USE_LOCAL_IMAGES = true;

$ErrorActionPreference = 'Stop'
$dir = Split-Path -Parent $MyInvocation.MyCommand.Path
$T = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/'
$U = 'https://upload.wikimedia.org/wikipedia/commons/'

$images = [ordered]@{
  'hero-hatay-aerial.jpg'      = $T + '2/27/Hatay_i_Tyrkiet_efter_jordsk%C3%A6lvet_2023.jpg/1920px-Hatay_i_Tyrkiet_efter_jordsk%C3%A6lvet_2023.jpg'
  'hatay-street-feb7.jpg'      = $T + 'c/cc/Hatay_in_the_2023_Gaziantep-Kahramanmara%C5%9F_earthquakes_01.jpg/1920px-Hatay_in_the_2023_Gaziantep-Kahramanmara%C5%9F_earthquakes_01.jpg'
  'copernicus-insar.jpg'       = $T + '1/1b/Earthquake_in_East_Anatolian_Fault_Zone.jpg/1920px-Earthquake_in_East_Anatolian_Fault_Zone.jpg'
  'islahiye-aerial.jpg'        = $T + '6/63/Aerial_View_of_Islahiye_after_the_7.8_magnitude_earthquake_in_Turkey.jpg/1920px-Aerial_View_of_Islahiye_after_the_7.8_magnitude_earthquake_in_Turkey.jpg'
  'uk-isar-hatay.jpg'          = $U + '9/92/Hatay%2C_Turkey%2C_8_February_2023._Members_of_the_UK%27s_International_Search_%26_Rescue_Team_prepare_their_kit_on_arrival_in_Hatay_ahead_of_commencing_search_%26_rescue_operations_following_the_6_February_earthquakes_01.jpg'
  'antakya-building.jpg'       = $T + '8/84/A_damaged_building_in_Antakya.jpg/1920px-A_damaged_building_in_Antakya.jpg'
  'rescue-dogs-gaziantep.jpg'  = $U + '7/7d/Gaziantep%2C_Turkey%2C_7_Feb_2023._UK_ISAR_search_and_rescue_dog_team_arrive_in_Turkey_as_part_of_the_UK%27s_response_to_the_earthquakes.jpg'
  'gaziantep-shelter.jpg'      = $T + '6/6c/2023_Gaziantep_Earthquake_Shelter.jpg/1920px-2023_Gaziantep_Earthquake_Shelter.jpg'
  'hatay-collapsed.jpg'        = $T + '3/39/Hatay_in_the_2023_Gaziantep-Kahramanmara%C5%9F_earthquakes_04.jpg/1920px-Hatay_in_the_2023_Gaziantep-Kahramanmara%C5%9F_earthquakes_04.jpg'
  'humanitarian-aid.jpg'       = $T + '2/27/USAID_humanitarian_assistance_and_disaster_relief_efforts_for_7.8_magnitude_earthquake_in_Turkiye_1.jpg/1920px-USAID_humanitarian_assistance_and_disaster_relief_efforts_for_7.8_magnitude_earthquake_in_Turkiye_1.jpg'
  'nasa-antakya-lights.jpg'    = $T + '2/24/Antakyarecover_bmhd_2023120_lrg.jpg/1920px-Antakyarecover_bmhd_2023120_lrg.jpg'
  'izmit-1999.jpg'             = $U + '1/12/August_17%2C_1999_Izmit_earthquake_Kocaeli.jpg'
  'elazig-2020.jpg'            = $U + 'c/c6/Elaz%C4%B1%C4%9F_Depremi_kurtarma_%C3%A7al%C4%B1%C5%9Fmalar%C4%B1.jpg'
  'hatay-2024.jpg'             = $T + '0/0f/Street_with_collapsed_buildings_and_mountains%2C_Hatay%2C_Turkey%2C_2024.jpg/1920px-Street_with_collapsed_buildings_and_mountains%2C_Hatay%2C_Turkey%2C_2024.jpg'
  'hatay-path-2024.jpg'        = $T + '2/21/Path_through_rubble_towards_a_hillside_town%2C_Hatay%2C_Turkey%2C_2024.jpg/1920px-Path_through_rubble_towards_a_hillside_town%2C_Hatay%2C_Turkey%2C_2024.jpg'
}

foreach ($name in $images.Keys) {
  $out = Join-Path $dir $name
  if (Test-Path $out) { Write-Host "exista deja: $name"; continue }
  Write-Host "descarc: $name"
  Invoke-WebRequest -Uri $images[$name] -OutFile $out -UserAgent 'SchoolProject-Turkey2023/1.0 (educational, non-commercial)'
  Start-Sleep -Milliseconds 400
}
Write-Host 'Gata. Seteaza USE_LOCAL_IMAGES = true in js/data.js.'
