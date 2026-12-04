(function () {
  "use strict";

  const C_RAW = [
    ["Chelsea", 93, 3002.3, 2165.1, 837.2, 182.2, 38.7, [["Enzo Fernández", "Benfica", "22/23", 121.0, 55.0, 66.0, 120], ["Kepa Arrizabalaga", "Athletic Club", "18/19", 80.0, 20.0, 60.0, 300], ["Moisés Caicedo", "Brighton", "23/24", 116.0, 75.0, 41.0, 55]]],
    ["Man Utd", 60, 2362.4, 1846.4, 516.0, 272.8, 27.9, [["Antony", "Ajax", "22/23", 95.0, 35.0, 60.0, 171], ["Anthony Martial", "Monaco", "15/16", 60.0, 8.0, 52.0, 650], ["Harry Maguire", "Leicester", "19/20", 87.0, 50.0, 37.0, 74]]],
    ["Man City", 82, 2463.9, 1973.7, 490.2, 69.0, 24.8, [["Jack Grealish", "Aston Villa", "21/22", 117.5, 65.0, 52.5, 81], ["Benjamin Mendy", "Monaco", "17/18", 57.5, 13.0, 44.5, 342], ["Nico González", "Porto", "24/25", 60.0, 18.0, 42.0, 233]]],
    ["Newcastle", 56, 1173.6, 756.8, 416.8, 154.3, 55.1, [["Alexander Isak", "Real Sociedad", "22/23", 77.5, 30.0, 47.5, 158], ["Nick Woltemade", "Stuttgart", "25/26", 75.0, 30.0, 45.0, 150], ["Yoane Wissa", "Brentford", "25/26", 57.7, 32.0, 25.7, 80]]],
    ["Liverpool", 60, 1852.5, 1572.7, 279.8, 82.7, 17.8, [["Virgil van Dijk", "Southampton", "17/18", 84.7, 30.0, 54.6, 182], ["Darwin Núñez", "Benfica", "22/23", 85.0, 55.0, 30.0, 55], ["Alexander Isak", "Newcastle", "25/26", 145.0, 120.0, 25.0, 21]]],
    ["Southampton", 65, 747.9, 487.8, 260.2, 121.5, 53.3, [["Roméo Lavia", "Man City U21", "22/23", 22.3, 2.0, 20.3, 1013], ["Guido Carrillo", "Monaco", "17/18", 22.0, 6.0, 16.0, 267], ["Sadio Mané", "Salzburg", "14/15", 23.0, 7.5, 15.5, 207]]],
    ["West Ham", 59, 1148.2, 890.2, 258.0, 78.9, 29.0, [["Mateus Fernandes", "Southampton", "25/26", 44.0, 15.0, 29.0, 193], ["Nayef Aguerd", "Stade Rennais", "22/23", 35.0, 12.0, 23.0, 192], ["Pablo", "Gil Vicente", "25/26", 23.0, 5.0, 18.0, 360]]],
    ["Everton", 55, 967.9, 711.5, 256.4, 182.2, 36.0, [["Amadou Onana", "Lille", "22/23", 39.9, 10.0, 29.9, 299], ["Gylfi Sigurdsson", "Swansea", "17/18", 49.4, 25.0, 24.4, 98], ["Tyler Dibling", "Southampton", "25/26", 40.5, 25.0, 15.5, 62]]],
    ["Arsenal", 59, 1741.5, 1494.9, 246.6, 78.0, 16.5, [["Ben White", "Brighton", "21/22", 58.5, 28.0, 30.5, 109], ["Declan Rice", "West Ham", "23/24", 116.6, 90.0, 26.6, 30], ["Kai Havertz", "Chelsea", "23/24", 75.0, 55.0, 20.0, 36]]],
    ["Aston Villa", 64, 977.6, 763.6, 214.0, 151.1, 28.0, [["Jhon Durán", "Chicago", "22/23", 29.5, 6.0, 23.5, 392], ["Ollie Watkins", "Brentford", "20/21", 34.0, 12.0, 22.0, 183], ["Tyrone Mings", "Bournemouth", "19/20", 22.3, 5.0, 17.3, 346]]],
    ["Wolves", 69, 902.6, 702.8, 199.7, 93.2, 28.4, [["Fábio Silva", "Porto", "20/21", 40.0, 12.0, 28.0, 233], ["Matheus Cunha", "Atlético", "23/24", 50.0, 25.0, 25.0, 100], ["Fer López", "Celta de Vigo", "25/26", 23.0, 5.0, 18.0, 360]]],
    ["Leicester", 50, 712.0, 523.4, 188.6, 119.7, 36.0, [["Wesley Fofana", "Saint-Étienne", "20/21", 35.0, 10.0, 25.0, 250], ["James Maddison", "Norwich", "18/19", 25.0, 10.0, 15.0, 150], ["Ayoze Pérez", "Newcastle", "19/20", 33.4, 20.0, 13.4, 67]]],
    ["Crystal Palace", 44, 602.5, 470.0, 132.5, 70.7, 28.2, [["Jaydee Canvot", "Toulouse", "25/26", 23.0, 4.0, 19.0, 475], ["Alexander Sørloth", "Midtjylland", "17/18", 16.0, 2.0, 14.0, 700], ["Marc Guéhi", "Chelsea", "21/22", 23.3, 10.0, 13.3, 133]]],
    ["Sunderland", 43, 295.2, 219.4, 75.8, 95.5, 34.6, [["Chemsdine Talbi", "Club Brugge", "25/26", 20.0, 8.0, 12.0, 150], ["Habib Diarra", "R. Strasbourg", "25/26", 31.5, 20.0, 11.5, 58], ["Nilson Angulo", "RSC Anderlecht", "25/26", 17.3, 7.0, 10.3, 148]]],
    ["Fulham", 37, 430.9, 380.3, 50.6, 16.2, 13.3, [["Kevin", "Shakhtar D.", "25/26", 40.0, 12.0, 28.0, 233], ["Emile Smith Rowe", "Arsenal", "24/25", 31.8, 22.0, 9.8, 45], ["Aleksandar Mitrović", "Newcastle", "18/19", 24.7, 15.0, 9.7, 65]]],
    ["Middlesbrough", 28, 131.3, 82.0, 49.3, 98.2, 60.1, [["Britt Assombalonga", "Nottm Forest", "17/18", 17.1, 5.0, 12.1, 242], ["Emmanuel Latte Lath", "Atalanta", "23/24", 7.1, 1.5, 5.6, 373], ["Marten de Roon", "Atalanta", "16/17", 10.5, 5.0, 5.5, 110]]],
    ["West Brom", 26, 146.2, 108.8, 37.4, 104.9, 34.4, [["Grady Diangana", "West Ham", "20/21", 13.5, 4.5, 9.0, 200], ["Oliver Burke", "Leipzig", "17/18", 15.2, 7.0, 8.2, 117], ["Yuning Zhang", "Vitesse", "17/18", 7.2, 0.7, 6.5, 929]]],
    ["Stoke City", 25, 146.6, 109.3, 37.3, 101.8, 34.1, [["Badou Ndiaye", "Galatasaray", "17/18", 16.0, 7.0, 9.0, 129], ["Giannelli Imbula", "FC Porto", "15/16", 24.3, 16.0, 8.3, 52], ["Joe Allen", "Liverpool", "16/17", 15.5, 8.0, 7.5, 94]]],
    ["Blackburn", 17, 30.5, 24.9, 5.6, 36.2, 22.3, [["Ben Brereton Díaz", "Nott'm Forest", "18/19", 8.3, 5.0, 3.3, 66], ["Sammie Szmodics", "Peterborough", "22/23", 3.0, 0.5, 2.5, 500], ["Mathias Jørgensen", "Bodø/Glimt", "25/26", 4.0, 2.5, 1.5, 60]]],
    ["Bolton", 5, 6.2, 3.2, 3.1, 216.8, 96.7, [["Tim Ream", "New York", "11/12", 3.1, 0.3, 2.9, 1140], ["Chung-yong Lee", "FC Seoul", "09/10", 2.5, 2.0, 0.5, 25], ["Eoin Toal", "Derry City", "22/23", 0.1, 0.1, 0.0, -20]]]
  ];

  const Y_RAW = [
    [2005, 3, 11.6, 5.6, 6, 106.7], [2006, 1, 0.9, 0.3, 0.7, 260], [2007, 6, 59.9, 44.9, 15, 33.5],
    [2008, 3, 20.5, 15.9, 4.5, 28.5], [2009, 6, 12.2, 8.9, 3.3, 36.9], [2010, 12, 93.7, 70.9, 22.8, 32.2],
    [2011, 17, 224.4, 157.6, 66.8, 42.4], [2012, 24, 165.5, 136.9, 28.6, 20.9], [2013, 30, 257.5, 202.4, 55.1, 27.2],
    [2014, 44, 734, 457.6, 276.3, 60.4], [2015, 62, 830.2, 561.3, 268.9, 47.9], [2016, 73, 1093.6, 682.9, 410.7, 60.1],
    [2017, 60, 1308.5, 778.3, 530.3, 68.1], [2018, 74, 1537.4, 1138.7, 398.7, 35], [2019, 57, 1291.2, 1003.5, 287.7, 28.7],
    [2020, 64, 1263.9, 1017.2, 246.6, 24.2], [2021, 45, 1053.6, 978.2, 75.4, 7.7], [2022, 88, 2000, 1583.8, 416.2, 26.3],
    [2023, 104, 2695.2, 2120.7, 574.5, 27.1], [2024, 88, 1624.1, 1435.8, 188.3, 13.1], [2025, 112, 3005.8, 2386.1, 619.7, 26],
    [2026, 24, 558.3, 499.4, 58.9, 11.8]
  ];

  const S_RAW = [
    ["Chelsea", [[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0.3,1.8,0.3],[0,1.8,0.3],[7.7,57,8],[5.3,93.3,13.3],[10.8,142.6,24.1],[12.6,201.2,36.7],[20,307.6,56.7],[58.3,410,114.9],[76.5,576,191.4],[61.8,766.8,253.2],[24,875.8,277.2],[35.2,1143,312.4],[13,1256,325.4],[99.8,1553.8,425.2],[281.6,2336.4,706.8],[105.5,2597.4,812.3],[16.9,2949.3,829.1],[8.1,3002.3,837.2]]],
    ["Man Utd", [[0,0,0],[0,0,0],[0.5,25.5,0.5],[0,25.5,0.5],[2.7,32.8,3.2],[14.7,49.5,17.9],[13,92.5,30.9],[-0.7,114,30.3],[8.3,125.8,38.5],[85.7,356.5,124.2],[71,503.5,195.2],[77,688.5,272.2],[57.4,852.9,329.6],[-2,967.9,327.6],[62.8,1127.7,390.4],[-18.1,1255.4,372.3],[-60.7,1424.7,311.6],[114,1662.7,425.6],[51.7,1865.4,477.3],[-25.5,2079.9,451.8],[64.2,2362.4,516],[0,2362.4,516]]],
    ["Man City", [[0,0,0],[0.7,0.9,0.7],[0,0.9,0.7],[0,0.9,0.7],[0,0.9,0.7],[3,64.9,3.6],[13,113.9,16.6],[9.7,129.1,26.3],[3,200.1,29.3],[13,262.6,42.3],[75,452.1,117.3],[48.7,617.6,166],[125.3,880.8,291.3],[59.4,1021,350.8],[6.5,1195.2,357.2],[48.8,1365.6,406],[52.5,1483.1,458.5],[-94.6,1648.5,363.9],[57.6,1900.6,421.5],[-18.5,1944.1,403],[112.2,2368.9,515.2],[-25,2463.9,490.2]]],
    ["Newcastle", [[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[-6.5,5.5,-6.5],[9.4,27.5,2.9],[23.1,96.7,25.9],[36.2,174.4,62.1],[18.3,206.2,80.4],[2.7,231.9,83.1],[13.4,322.8,96.5],[7.8,361.6,104.3],[13.4,391,117.7],[95.1,635.6,212.8],[43.6,831.2,256.4],[40.2,899.4,296.6],[120.3,1173.6,416.8],[0,1173.6,416.8]]],
    ["Liverpool", [[6,11.2,6],[0,11.2,6],[0,11.2,6],[0,11.2,6],[0,11.2,6],[2.8,16,8.8],[20.5,72.5,29.3],[15,91.5,44.3],[17.9,152.9,62.1],[63.9,296.8,126.1],[-0.6,327.7,125.5],[31.9,409.6,157.4],[25,498.6,182.4],[58.9,775.4,241.2],[-0.1,777.3,241.1],[-8.6,866.3,232.5],[4.5,908.1,236.9],[36.4,1051.5,273.3],[2.5,1265.5,275.8],[-38,1307.5,237.8],[33.4,1788.9,271.2],[8.6,1852.5,279.8]]],
    ["Southampton", [[0,0,0],[0,0,0],[0,0,0],[0.3,1.5,0.3],[0,1.5,0.3],[-0.1,2.9,0.2],[-0.2,3.7,0],[2.4,19.4,2.4],[3,29.4,5.4],[27.5,78.9,32.9],[17.7,130.6,50.6],[22.4,182.5,73],[23.8,221.7,96.8],[51.8,306,148.5],[23.5,363.5,172],[5.3,388.8,177.3],[6.2,426,183.5],[37.2,510,220.7],[15.3,582.5,235.9],[12.6,700.5,248.6],[7.6,739.9,256.2],[4,747.9,260.2]]],
    ["West Ham", [[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[17.1,27.3,17.1],[7,53.8,24.1],[12.4,108.2,36.5],[13.1,142.7,49.6],[6.9,242.1,56.5],[17.3,331.4,73.8],[19.7,379.6,93.5],[4.6,471.6,98.2],[46.6,656.2,144.8],[4.7,805.7,149.5],[33.4,950.1,182.9],[58.8,1093.9,241.7],[16.3,1148.2,258]]],
    ["Everton", [[0,0.4,0],[0,0.4,0],[0,0.4,0],[0,0.4,0],[-0.1,0.4,0],[0,0.4,0],[-0.3,0.7,-0.3],[0.1,1,-0.2],[12.2,23.8,12],[12.7,64,24.6],[7.5,83.6,32.2],[16.1,122.8,48.3],[63.5,312.8,111.8],[41.7,424.9,153.4],[-13.1,532.8,140.3],[10.1,606.9,150.4],[-6,608.9,144.4],[35.6,729.5,180],[9.5,767,189.5],[17.2,815.2,206.7],[40.8,942.9,247.4],[9,967.9,256.4]]],
    ["Arsenal", [[0,0,0],[0,0,0],[1.8,4.3,1.8],[0,4.3,1.8],[0,4.3,1.8],[0,4.3,1.8],[11.3,18.1,13.2],[-7,64.2,6.2],[0,64.2,6.2],[32.7,150.9,38.9],[7,165.9,45.9],[32,250.4,77.9],[13,303.4,90.9],[4.5,480.9,95.5],[47.5,617.9,143],[18,701.9,161],[46.6,867.5,207.6],[19.4,1000.9,227],[26.4,1287.3,253.4],[-22.4,1394.9,231],[13.6,1689.5,244.6],[2,1741.5,246.6]]],
    ["Aston Villa", [[0,0,0],[0,0,0],[6.7,13.2,6.7],[6.3,28.2,12.9],[0,28.2,12.9],[0,28.2,12.9],[0,28.2,12.9],[0,28.2,12.9],[0.5,31.7,13.4],[0,31.7,13.4],[19.7,87.9,33.1],[9,101.1,42.1],[3.3,104.6,45.4],[3.6,110.7,48.9],[69.1,234.8,118],[49.8,330.9,167.8],[3.6,446.5,171.4],[-20.5,546,150.9],[10,677,160.9],[39.9,871.7,200.7],[4.8,941.2,205.5],[8.5,977.7,214]]],
    ["Wolves", [[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0.4,1.6,0.4],[3.1,5.8,3.5],[1.7,20.1,5.1],[20,57.1,25.1],[21.4,130.9,46.5],[21.4,249,67.9],[39.4,352.4,107.3],[-1.5,378.8,105.8],[15.2,523,120.9],[36.3,655.6,157.2],[4.4,719.5,161.6],[53.5,887,215.1],[-15.4,902.6,199.7]]],
    ["Leicester", [[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0.7,1.7,0.7],[1.1,4.2,1.8],[0.2,5.4,2],[-0.3,5.9,1.8],[11.5,41.9,13.3],[18.7,128.1,32],[29.5,222.6,61.5],[34.1,337.2,95.6],[15.6,434.8,111.2],[27.9,490.7,139.1],[-8.4,528.3,130.7],[7,545.3,137.7],[30.1,621.9,167.8],[20.8,710,188.6],[0,712,188.6],[0,712,188.6]]],
    ["Crystal Palace", [[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,1.3,0],[4,8.6,4.1],[1.1,12.2,5.2],[0,26.2,5.2],[12.3,53.5,17.5],[27.5,115,45],[12.7,141.7,57.7],[-6.9,147.8,50.8],[6.4,166.7,57.2],[2.4,240.2,59.7],[18.1,285.8,77.8],[10.2,336.5,88],[3.8,443.3,91.8],[26,512.8,117.8],[14.7,602.5,132.5]]],
    ["Sunderland", [[0,0,0],[0,0,0],[4.8,10.8,4.8],[0,10.8,4.8],[0,10.8,4.8],[0,13.3,4.8],[1.5,15.7,6.3],[0,15.7,6.3],[3.1,22.9,9.5],[-1.6,24.8,7.9],[0.3,27.6,8.2],[10.1,55.6,18.2],[-0.4,56.2,17.8],[-0.2,56.4,17.6],[0,56.4,17.6],[0,56.4,17.6],[-0.2,56.7,17.4],[1.7,61.6,19.1],[-4.8,70.5,14.3],[4,75.8,18.3],[40.6,270.4,58.9],[16.9,295.2,75.8]]],
    ["Fulham", [[0,0,0],[0,0,0],[1.3,5.9,1.3],[0,5.9,1.3],[0,5.9,1.3],[0,5.9,1.3],[-0.5,7.5,0.8],[0,7.5,0.8],[0,7.5,0.8],[-0.5,7.8,0.3],[1.4,13.9,1.7],[-0.5,14.9,1.2],[0.5,17.4,1.7],[16.6,66.9,18.3],[0,66.9,18.3],[0,101.1,18.2],[2,123.1,20.2],[-2.2,189.4,18],[-9.1,267.7,8.9],[8.6,359.2,17.4],[27,399.7,44.4],[6.2,430.9,50.6]]],
    ["Middlesbrough", [[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0.1,0.2,0.1],[0,0.2,0.1],[0,0.2,0.1],[0,0.2,0.1],[1.1,2.5,1.1],[-1,5.5,0.1],[5.8,26.8,6],[19,60.8,25],[2.7,66.5,27.7],[2.8,74.3,30.5],[1.3,79.7,31.8],[2.3,87.4,34.1],[5,94,39.2],[6.6,106.9,45.8],[3.4,118.8,49.2],[0.1,131.3,49.3],[0,131.3,49.3]]],
    ["West Brom", [[0,0,0],[0,0,0],[0,0,0],[-2,4,-2],[0,4,-2],[0.1,4.3,-1.9],[0,4.3,-1.9],[0,4.3,-1.9],[0,4.3,-1.9],[1.4,6.7,-0.5],[4.3,32,3.8],[2.9,51.9,6.7],[18.4,88,25.1],[7.5,101.2,32.6],[0.6,102.8,33.2],[4.7,125.5,37.9],[0,125.5,37.9],[0,126.5,37.9],[0,126.5,37.9],[-1.3,131.2,36.6],[0.8,146.2,37.4],[0,146.2,37.4]]],
    ["Stoke City", [[0,0,0],[0,0,0],[-0.1,0.1,-0.1],[0,0.1,-0.1],[0,0.1,-0.1],[2.3,3.9,2.1],[0,3.9,2.1],[-0.1,8.3,2],[-1.4,14.9,0.6],[0,14.9,0.6],[1.9,40.5,2.5],[15.8,80.3,18.2],[-3.3,88,14.9],[14.7,111.2,29.6],[0,111.2,29.6],[1.3,113.4,30.9],[1.1,116.3,32],[0,116.3,32],[3,126.6,35],[-0.3,135.1,34.8],[-1,141.1,33.8],[3.5,146.6,37.3]]],
    ["Blackburn", [[0,0,0],[0,0,0],[0,0,0],[0,0,0],[-0.1,0.6,-0.1],[0,0.6,-0.1],[0,0.6,-0.1],[0,0.6,-0.1],[0,0.6,-0.1],[0,0.6,-0.1],[0.1,1.7,0],[0,1.7,0],[0,1.7,0],[0.2,3.9,0.2],[3.3,12.2,3.5],[-2.1,12.8,1.4],[0,12.8,1.4],[2.5,15.8,3.9],[-0.7,16.8,3.2],[0.5,18,3.7],[0.4,26.5,4.1],[1.5,30.5,5.6]]],
    ["Bolton", [[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0.5,2.5,0.5],[0,2.5,0.5],[0,2.5,0.5],[2.7,5.9,3.2],[0,5.9,3.2],[0,5.9,3.2],[0,5.9,3.2],[0,5.9,3.2],[0,5.9,3.2],[-0.1,6.1,3.1],[0,6.1,3.1],[0,6.1,3.1],[0,6.1,3.1],[0,6.2,3.1],[0,6.2,3.1],[0,6.2,3.1],[0,6.2,3.1],[0,6.2,3.1]]]
  ];

  const HICP_MONTHLY = [["2005-01", 1.9], ["2005-02", 2.1], ["2005-03", 2.2], ["2005-04", 2.1], ["2005-05", 2.0], ["2005-06", 2.0], ["2005-07", 2.1], ["2005-08", 2.2], ["2005-09", 2.6], ["2005-10", 2.4], ["2005-11", 2.3], ["2005-12", 2.2], ["2006-01", 2.4], ["2006-02", 2.4], ["2006-03", 2.2], ["2006-04", 2.4], ["2006-05", 2.5], ["2006-06", 2.5], ["2006-07", 2.4], ["2006-08", 2.3], ["2006-09", 1.8], ["2006-10", 1.6], ["2006-11", 1.9], ["2006-12", 1.9], ["2007-01", 1.8], ["2007-02", 1.9], ["2007-03", 1.9], ["2007-04", 1.9], ["2007-05", 1.9], ["2007-06", 1.9], ["2007-07", 1.8], ["2007-08", 1.7], ["2007-09", 2.1], ["2007-10", 2.5], ["2007-11", 3.0], ["2007-12", 3.1], ["2008-01", 3.2], ["2008-02", 3.3], ["2008-03", 3.6], ["2008-04", 3.3], ["2008-05", 3.7], ["2008-06", 4.0], ["2008-07", 4.1], ["2008-08", 3.8], ["2008-09", 3.7], ["2008-10", 3.2], ["2008-11", 2.1], ["2008-12", 1.6], ["2009-01", 1.1], ["2009-02", 1.2], ["2009-03", 0.6], ["2009-04", 0.6], ["2009-05", 0.0], ["2009-06", -0.1], ["2009-07", -0.7], ["2009-08", -0.2], ["2009-09", -0.3], ["2009-10", -0.1], ["2009-11", 0.5], ["2009-12", 0.9], ["2010-01", 1.0], ["2010-02", 0.8], ["2010-03", 1.6], ["2010-04", 1.6], ["2010-05", 1.7], ["2010-06", 1.5], ["2010-07", 1.7], ["2010-08", 1.6], ["2010-09", 1.9], ["2010-10", 1.9], ["2010-11", 1.9], ["2010-12", 2.2], ["2011-01", 2.3], ["2011-02", 2.4], ["2011-03", 2.7], ["2011-04", 2.8], ["2011-05", 2.7], ["2011-06", 2.7], ["2011-07", 2.5], ["2011-08", 2.5], ["2011-09", 3.0], ["2011-10", 3.0], ["2011-11", 3.0], ["2011-12", 2.8], ["2012-01", 2.7], ["2012-02", 2.7], ["2012-03", 2.7], ["2012-04", 2.6], ["2012-05", 2.4], ["2012-06", 2.4], ["2012-07", 2.4], ["2012-08", 2.6], ["2012-09", 2.6], ["2012-10", 2.5], ["2012-11", 2.2], ["2012-12", 2.2], ["2013-01", 2.0], ["2013-02", 1.9], ["2013-03", 1.7], ["2013-04", 1.2], ["2013-05", 1.4], ["2013-06", 1.6], ["2013-07", 1.6], ["2013-08", 1.3], ["2013-09", 1.1], ["2013-10", 0.7], ["2013-11", 0.9], ["2013-12", 0.8], ["2014-01", 0.8], ["2014-02", 0.7], ["2014-03", 0.5], ["2014-04", 0.7], ["2014-05", 0.5], ["2014-06", 0.5], ["2014-07", 0.4], ["2014-08", 0.4], ["2014-09", 0.3], ["2014-10", 0.4], ["2014-11", 0.3], ["2014-12", -0.2], ["2015-01", -0.6], ["2015-02", -0.3], ["2015-03", -0.1], ["2015-04", 0.2], ["2015-05", 0.6], ["2015-06", 0.5], ["2015-07", 0.6], ["2015-08", 0.4], ["2015-09", 0.2], ["2015-10", 0.4], ["2015-11", 0.1], ["2015-12", 0.2], ["2016-01", 0.3], ["2016-02", -0.1], ["2016-03", 0.0], ["2016-04", -0.3], ["2016-05", -0.1], ["2016-06", 0.1], ["2016-07", 0.2], ["2016-08", 0.2], ["2016-09", 0.4], ["2016-10", 0.5], ["2016-11", 0.6], ["2016-12", 1.1], ["2017-01", 1.7], ["2017-02", 2.0], ["2017-03", 1.5], ["2017-04", 1.9], ["2017-05", 1.4], ["2017-06", 1.3], ["2017-07", 1.3], ["2017-08", 1.5], ["2017-09", 1.6], ["2017-10", 1.4], ["2017-11", 1.5], ["2017-12", 1.3], ["2018-01", 1.3], ["2018-02", 1.1], ["2018-03", 1.4], ["2018-04", 1.2], ["2018-05", 2.0], ["2018-06", 2.0], ["2018-07", 2.2], ["2018-08", 2.1], ["2018-09", 2.1], ["2018-10", 2.3], ["2018-11", 1.9], ["2018-12", 1.5], ["2019-01", 1.4], ["2019-02", 1.5], ["2019-03", 1.4], ["2019-04", 1.7], ["2019-05", 1.2], ["2019-06", 1.3], ["2019-07", 1.0], ["2019-08", 1.0], ["2019-09", 0.8], ["2019-10", 0.7], ["2019-11", 1.0], ["2019-12", 1.3], ["2020-01", 1.4], ["2020-02", 1.2], ["2020-03", 0.7], ["2020-04", 0.3], ["2020-05", 0.1], ["2020-06", 0.3], ["2020-07", 0.4], ["2020-08", -0.2], ["2020-09", -0.3], ["2020-10", -0.3], ["2020-11", -0.3], ["2020-12", -0.3], ["2021-01", 0.9], ["2021-02", 0.9], ["2021-03", 1.3], ["2021-04", 1.6], ["2021-05", 2.0], ["2021-06", 1.9], ["2021-07", 2.2], ["2021-08", 3.0], ["2021-09", 3.4], ["2021-10", 4.1], ["2021-11", 4.9], ["2021-12", 5.0], ["2022-01", 5.1], ["2022-02", 5.9], ["2022-03", 7.4], ["2022-04", 7.5], ["2022-05", 8.1], ["2022-06", 8.6], ["2022-07", 8.9], ["2022-08", 9.1], ["2022-09", 9.9], ["2022-10", 10.6], ["2022-11", 10.1], ["2022-12", 9.2], ["2023-01", 8.6], ["2023-02", 8.5], ["2023-03", 6.9], ["2023-04", 6.9], ["2023-05", 6.1], ["2023-06", 5.5], ["2023-07", 5.3], ["2023-08", 5.2], ["2023-09", 4.3], ["2023-10", 2.9], ["2023-11", 2.4], ["2023-12", 2.9], ["2024-01", 2.8], ["2024-02", 2.6], ["2024-03", 2.4], ["2024-04", 2.4], ["2024-05", 2.6], ["2024-06", 2.5], ["2024-07", 2.6], ["2024-08", 2.2], ["2024-09", 1.7], ["2024-10", 2.0], ["2024-11", 2.2], ["2024-12", 2.4], ["2025-01", 2.5], ["2025-02", 2.3], ["2025-03", 2.2], ["2025-04", 2.2], ["2025-05", 1.9], ["2025-06", 2.0], ["2025-07", 2.0], ["2025-08", 2.0], ["2025-09", 2.2], ["2025-10", 2.1], ["2025-11", 2.1], ["2025-12", 2.0], ["2026-01", 1.7], ["2026-02", 1.9], ["2026-03", 2.6], ["2026-04", 3.0], ["2026-05", 3.2], ["2026-06", 2.8]];
  const VAL_SERIES = {"Arsenal": [[2005, 240.0], [2006, 464.0], [2007, 600.0], [2008, 598.0], [2009, 605.0], [2010, 605.0], [2011, 731.0], [2012, 800.0], [2013, 848.0], [2014, 790.0], [2015, 845.0], [2016, 1530.0], [2017, 1500.0], [2018, 1830.0], [2019, 1800.0], [2020, 1400.0], [2021, 1990.0], [2022, 1300.0], [2023, 1250.0], [2024, 2100.0], [2025, 2600.0]], "Chelsea": [[2005, 250.0], [2006, 381.0], [2007, 578.0], [2008, 381.0], [2009, 366.6], [2010, 422.2], [2011, 400.0], [2012, 474.0], [2013, 588.0], [2014, 515.0], [2015, 901.0], [2016, 1230.0], [2017, 1430.0], [2018, 1545.0], [2019, 2195.0], [2020, 1880.0], [2021, 2260.0], [2022, 2500.0], [2023, 2480.0], [2024, 2460.0], [2025, 3200.0]], "Everton": [[2005, 75.9], [2006, 75.0], [2007, 98.0], [2008, 98.0], [2009, 143.0], [2010, 100.0], [2011, 120.0], [2012, 110.0], [2013, 112.0], [2014, 133.0], [2015, 127.0], [2016, 285.0], [2017, 440.0], [2018, 363.0], [2019, 257.0], [2020, 475.0], [2021, 475.0], [2022, 300.0], [2023, 550.0], [2024, 400.0], [2025, 240.0]], "Liverpool": [[2005, 181.2], [2006, 176.0], [2007, 198.9], [2008, 210.9], [2009, 237.0], [2010, 225.3], [2011, 203.3], [2012, 233.2], [2013, 240.6], [2014, 305.9], [2015, 391.8], [2016, 403.8], [2017, 427.2], [2018, 513.7], [2019, 604.7], [2020, 558.6], [2021, 550.4], [2022, 701.7], [2023, 682.9], [2024, 714.7], [2025, 836.1]], "Man Utd": [[2005, 246.4], [2006, 242.6], [2007, 315.2], [2008, 324.8], [2009, 327.0], [2010, 349.8], [2011, 367.0], [2012, 395.9], [2013, 423.8], [2014, 518.0], [2015, 519.5], [2016, 689.0], [2017, 676.3], [2018, 666.0], [2019, 711.5], [2020, 580.4], [2021, 558.0], [2022, 688.6], [2023, 745.8], [2024, 770.6], [2025, 793.1]], "Tottenham": [[2005, 104.5], [2006, 107.2], [2007, 153.1], [2008, 145.0], [2009, 132.7], [2010, 146.3], [2011, 181.0], [2012, 178.2], [2013, 172.0], [2014, 215.8], [2015, 257.5], [2016, 279.7], [2017, 355.6], [2018, 428.3], [2019, 521.1], [2020, 445.7], [2021, 406.2], [2022, 523.0], [2023, 631.5], [2024, 615.0], [2025, 672.6]], "Man City": [[2005, 90.1], [2006, 89.4], [2007, 84.6], [2008, 104.0], [2009, 101.2], [2010, 152.8], [2011, 169.6], [2012, 285.6], [2013, 316.2], [2014, 414.4], [2015, 463.5], [2016, 524.9], [2017, 527.7], [2018, 568.4], [2019, 610.6], [2020, 549.2], [2021, 644.9], [2022, 731.0], [2023, 825.9], [2024, 837.8], [2025, 829.3]], "Newcastle": [[2005, 128.9], [2006, 124.3], [2007, 129.4], [2008, 126.6], [2009, 101.0], [2010, null], [2011, 98.0], [2012, 115.3], [2013, 111.9], [2014, 155.1], [2015, 169.3], [2016, 168.2], [2017, null], [2018, 201.5], [2019, null], [2020, null], [2021, 170.1], [2022, 212.3], [2023, 287.8], [2024, 371.8], [2025, 398.4]], "Aston Villa": [[2005, 64.0], [2006, 62.0], [2007, 62.0], [2008, 78.3], [2009, 95.5], [2010, 95.0], [2011, 109.4], [2012, 99.3], [2013, 98.6], [2014, 200.0], [2015, 133.0], [2016, 148.8], [2017, null], [2018, null], [2019, null], [2020, null], [2021, 207.3], [2022, 210.9], [2023, 250.5], [2024, 310.2], [2025, 450.2]], "West Ham": [[2005, null], [2006, 86.9], [2007, 85.1], [2008, 103.0], [2009, null], [2010, 87.6], [2011, 89.1], [2012, 58.0], [2013, 104.8], [2014, 137.4], [2015, 160.9], [2016, 192.3], [2017, 213.3], [2018, 197.9], [2019, 216.4], [2020, 158.0], [2021, 221.5], [2022, 301.2], [2023, 275.1], [2024, 322.2], [2025, 276.0]], "Fulham": [[2005, null], [2006, null], [2007, null], [2008, null], [2009, null], [2010, 94.2], [2011, 88.8], [2012, 98.0], [2013, 86.0], [2014, null], [2015, null], [2016, null], [2017, null], [2018, null], [2019, null], [2020, null], [2021, null], [2022, null], [2023, 209.8], [2024, 212.2], [2025, 227.6]], "Southampton": [[2005, null], [2006, null], [2007, null], [2008, null], [2009, null], [2010, null], [2011, null], [2012, 28.4], [2013, 84.8], [2014, 126.9], [2015, 149.5], [2016, 163.3], [2017, 212.1], [2018, 172.0], [2019, null], [2020, null], [2021, 177.5], [2022, 177.7], [2023, null], [2024, null], [2025, 150.0]], "Leicester": [[2005, null], [2006, null], [2007, null], [2008, null], [2009, null], [2010, null], [2011, null], [2012, null], [2013, null], [2014, 38.5], [2015, 137.2], [2016, 172.1], [2017, 271.1], [2018, 179.4], [2019, 200.0], [2020, 171.0], [2021, 255.5], [2022, 252.2], [2023, null], [2024, null], [2025, 218.3]], "Crystal Palace": [[2005, null], [2006, null], [2007, null], [2008, null], [2009, null], [2010, null], [2011, null], [2012, null], [2013, null], [2014, 111.7], [2015, 130.8], [2016, 124.8], [2017, 164.0], [2018, 169.0], [2019, 174.5], [2020, 161.3], [2021, null], [2022, 188.9], [2023, 206.5], [2024, 218.9], [2025, 232.5]], "Sunderland": [[2005, null], [2006, null], [2007, null], [2008, null], [2009, null], [2010, null], [2011, 87.9], [2012, 96.4], [2013, 89.5], [2014, 124.8], [2015, 132.9], [2016, 144.4], [2017, 143.8], [2018, null], [2019, null], [2020, null], [2021, null], [2022, null], [2023, null], [2024, null], [2025, null]], "West Brom": [[2005, null], [2006, null], [2007, null], [2008, null], [2009, null], [2010, null], [2011, 68.0], [2012, 82.7], [2013, 82.4], [2014, 108.0], [2015, 126.6], [2016, 119.9], [2017, 160.5], [2018, null], [2019, null], [2020, null], [2021, null], [2022, null], [2023, null], [2024, null], [2025, null]], "Wolves": [[2005, null], [2006, null], [2007, null], [2008, null], [2009, null], [2010, null], [2011, 73.8], [2012, null], [2013, null], [2014, null], [2015, null], [2016, null], [2017, null], [2018, null], [2019, 195.5], [2020, 151.2], [2021, 219.2], [2022, 195.4], [2023, null], [2024, 206.9], [2025, 206.3]], "Blackburn": [[2005, null], [2006, null], [2007, null], [2008, null], [2009, null], [2010, null], [2011, 66.9], [2012, 66.6], [2013, 31.4], [2014, null], [2015, null], [2016, null], [2017, null], [2018, null], [2019, null], [2020, null], [2021, null], [2022, null], [2023, null], [2024, null], [2025, 28.0]], "Bolton": [[2005, 78.6], [2006, null], [2007, null], [2008, null], [2009, null], [2010, null], [2011, 78.4], [2012, 80.2], [2013, 33.6], [2014, null], [2015, null], [2016, null], [2017, null], [2018, null], [2019, null], [2020, null], [2021, null], [2022, null], [2023, null], [2024, null], [2025, null]], "Middlesbrough": [[2005, 77.0], [2006, null], [2007, null], [2008, null], [2009, null], [2010, null], [2011, null], [2012, null], [2013, 16.7], [2014, null], [2015, null], [2016, null], [2017, 138.1], [2018, null], [2019, null], [2020, null], [2021, null], [2022, null], [2023, null], [2024, null], [2025, null]], "Stoke City": [[2005, null], [2006, null], [2007, null], [2008, null], [2009, null], [2010, null], [2011, 77.2], [2012, 87.6], [2013, 78.9], [2014, 117.6], [2015, 130.9], [2016, 127.2], [2017, 158.3], [2018, null], [2019, null], [2020, null], [2021, null], [2022, null], [2023, null], [2024, null], [2025, null]]};

  const CLUB_DATA = C_RAW.map(function (c) {
    return {
      club: c[0],
      count: c[1],
      paid: c[2],
      est: c[3],
      overpay: c[4],
      avgDef: c[5],
      weightedPct: c[6],
      topDeals: c[7].map(function (d) {
        return { jugador: d[0], orig: d[1], temp: d[2], paid: d[3], est: d[4], overpay: d[5], def: d[6] };
      })
    };
  });

  const YEAR_DATA = Y_RAW.map(function (y) {
    return { year: y[0], count: y[1], paid: y[2], est: y[3], overpay: y[4], weightedPct: y[5] };
  });

  const CLUB_SERIES = S_RAW.map(function (s) {
    return {
      club: s[0],
      series: s[1].map(function (a, i) {
        const yr = 2005 + i;
        const valArr = VAL_SERIES[s[0]] || [];
        const foundVal = valArr.find(function (v) { return v[0] === yr; });
        return {
          y: yr,
          yrOver: a[0],
          cumPaid: a[1],
          cumOver: a[2],
          clubVal: foundVal ? foundVal[1] : null
        };
      })
    };
  });

  const HICP = {
    2005: 2.2, 2006: 2.2, 2007: 2.1, 2008: 3.3, 2009: 0.3, 2010: 1.6,
    2011: 2.7, 2012: 2.5, 2013: 1.4, 2014: 0.4, 2015: 0.2, 2016: 0.2,
    2017: 1.5, 2018: 1.8, 2019: 1.2, 2020: 0.3, 2021: 2.6, 2022: 8.4,
    2023: 5.4, 2024: 2.4, 2025: 2.1, 2026: 2.0
  };

  /* Reuters Graphics Editorial Data Palette (Print & Newsroom Proven) */
  const COLS = [
    "#034694", "#c82829", "#1d70b8", "#111417", "#8f191a",
    "#c47f17", "#6c1d45", "#004488", "#1b6b63", "#5a3e85",
    "#b86b11", "#2b5c8f", "#a63a50", "#3d5a80", "#5c646c",
    "#9e2a2b", "#4a6fa5", "#7f5539", "#335c67", "#6e757c"
  ];

  const $ = function (id) { return document.getElementById(id); };
  const fmtM = function (v) {
    return "€" + Number(v).toLocaleString("es-CL", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "M";
  };
  const fmtP = function (v) {
    return Number(v).toLocaleString("es-CL", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "%";
  };

  /* Tooltip Manager */
  const tip = $("chartTooltip");
  function posTip(e) {
    if (!tip || !e) return;
    const cx = e.touches ? e.touches[0].clientX : e.clientX;
    const cy = e.touches ? e.touches[0].clientY : e.clientY;
    const w = tip.offsetWidth || 260;
    const h = tip.offsetHeight || 120;
    tip.style.left = Math.max(10, cx + 14 + w > window.innerWidth - 10 ? cx - w - 14 : cx + 14) + "px";
    tip.style.top = Math.max(10, cy - h - 14 < 10 ? cy + 14 : cy - h - 14) + "px";
  }
  function showTip(e, title, lines) {
    if (!tip) return;
    tip.innerHTML = '<div class="chart-tooltip-title">' + title + '</div>' + lines.map(function (l) { return '<div>' + l + '</div>'; }).join("");
    tip.classList.add("visible");
    tip.setAttribute("aria-hidden", "false");
    posTip(e);
  }
  function hideTip() {
    if (tip) {
      tip.classList.remove("visible");
      tip.setAttribute("aria-hidden", "true");
    }
  }
  document.addEventListener("click", function (e) {
    if (!e.target.closest || !e.target.closest("[data-tip]")) hideTip();
  });

  /* Mobile Drawer & Scroll Progress */
  const mt = $("menuToggle");
  const md = $("mobileDrawer");
  const rp = $("readingProgress");
  if (mt && md) {
    mt.addEventListener("click", function () {
      const o = md.classList.toggle("open");
      mt.setAttribute("aria-expanded", String(o));
    });
    md.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        md.classList.remove("open");
        mt.setAttribute("aria-expanded", "false");
      });
    });
  }
  window.addEventListener("scroll", function () {
    const d = document.documentElement;
    const m = d.scrollHeight - d.clientHeight;
    if (rp) rp.style.width = (m > 0 ? Math.min(100, Math.max(0, (window.scrollY / m) * 100)) : 0).toFixed(1) + "%";
  }, { passive: true });


  /* ==========================================================================
     NEW DATASETS FOR ENTREGA 06:
     1) PREMIER LEAGUE HISTORICAL POINTS (2005–2025, FROM USER CSV)
     2) TOTTENHAM HOTSPUR VERIFIED SALES (FROM Transfers_cleaned2.csv)
     3) CHILEAN LIGA DE PRIMERA PLAYERS (VERIFIED TRANSFERMARKT VALUATIONS)
     ========================================================================== */
  const POINTS_DATA = [
    { rank: 1,  club: "Man City",       full: "Manchester City",       seasons: 20, pts: 1513, avg: 75.65, titles: 8 },
    { rank: 2,  club: "Liverpool",      full: "Liverpool",             seasons: 20, pts: 1493, avg: 74.65, titles: 2 },
    { rank: 3,  club: "Man Utd",        full: "Manchester United",     seasons: 20, pts: 1483, avg: 74.15, titles: 5 },
    { rank: 4,  club: "Chelsea",        full: "Chelsea",               seasons: 20, pts: 1475, avg: 73.75, titles: 5 },
    { rank: 5,  club: "Arsenal",        full: "Arsenal",               seasons: 20, pts: 1442, avg: 72.10, titles: 0 },
    { rank: 6,  club: "Tottenham",      full: "Tottenham Hotspur",     seasons: 20, pts: 1288, avg: 64.40, titles: 0 },
    { rank: 7,  club: "Everton",        full: "Everton",               seasons: 20, pts: 1071, avg: 53.55, titles: 0 },
    { rank: 8,  club: "West Ham",       full: "West Ham United",       seasons: 19, pts: 893,  avg: 47.00, titles: 0 },
    { rank: 9,  club: "Newcastle",      full: "Newcastle United",      seasons: 18, pts: 879,  avg: 48.83, titles: 0 },
    { rank: 10, club: "Aston Villa",    full: "Aston Villa",           seasons: 17, pts: 828,  avg: 48.71, titles: 0 },
    { rank: 11, club: "Fulham",         full: "Fulham",                seasons: 14, pts: 605,  avg: 43.21, titles: 0 },
    { rank: 12, club: "Crystal Palace", full: "Crystal Palace",        seasons: 12, pts: 551,  avg: 45.92, titles: 0 },
    { rank: 13, club: "Southampton",    full: "Southampton",           seasons: 12, pts: 513,  avg: 42.75, titles: 0 },
    { rank: 14, club: "Leicester",      full: "Leicester City",        seasons: 10, pts: 504,  avg: 50.40, titles: 1 },
    { rank: 15, club: "Stoke City",     full: "Stoke City",            seasons: 10, pts: 457,  avg: 45.70, titles: 0 },
    { rank: 16, club: "Wolves",         full: "Wolverhampton",         seasons: 10, pts: 444,  avg: 44.40, titles: 0 },
    { rank: 17, club: "West Brom",      full: "West Bromwich Albion",  seasons: 11, pts: 430,  avg: 39.09, titles: 0 },
    { rank: 18, club: "Sunderland",     full: "Sunderland",            seasons: 11, pts: 404,  avg: 36.73, titles: 0 },
    { rank: 19, club: "Brighton",       full: "Brighton",              seasons: 8,  pts: 380,  avg: 47.50, titles: 0 },
    { rank: 20, club: "Bournemouth",    full: "Bournemouth",           seasons: 8,  pts: 354,  avg: 44.25, titles: 0 }
  ];

  const CLUB_BADGES = {
    "Chelsea":       { code: "t8",   abbr: "CHE" },
    "Man Utd":       { code: "t1",   abbr: "MUN" },
    "Man City":      { code: "t43",  abbr: "MCI" },
    "Newcastle":     { code: "t4",   abbr: "NEW" },
    "Liverpool":     { code: "t14",  abbr: "LIV" },
    "Southampton":   { code: "t20",  abbr: "SOU" },
    "West Ham":      { code: "t21",  abbr: "WHU" },
    "Everton":       { code: "t11",  abbr: "EVE" },
    "Arsenal":       { code: "t3",   abbr: "ARS" },
    "Aston Villa":   { code: "t7",   abbr: "AVL" },
    "Wolves":        { code: "t39",  abbr: "WOL" },
    "Leicester":     { code: "t13",  abbr: "LEI" },
    "Crystal Palace":{ code: "t31",  abbr: "CRY" },
    "Sunderland":    { code: "t56",  abbr: "SUN" },
    "Fulham":        { code: "t54",  abbr: "FUL" },
    "Middlesbrough": { code: "t25",  abbr: "MID" },
    "West Brom":     { code: "t35",  abbr: "WBA" },
    "Stoke City":    { code: "t110", abbr: "STK" },
    "Blackburn":     { code: "t5",   abbr: "BLB" },
    "Bolton":        { code: "t30",  abbr: "BOL" },
    "Tottenham":     { code: "t6",   abbr: "TOT" }
  };

  const TOTTENHAM_DOSSIER = {
    club: "Tottenham",
    title: "Tottenham Hotspur — Contexto en el Big Six (valoración, tabla histórica y ventas auditadas)",
    summary: 'Valor patrimonial 2005–2025: <strong class="tabular" style="color:var(--data-market);">€104,5M → €672,6M (+543,6%)</strong> · Tabla Premier (20 temp.): <strong class="tabular">6° lugar (1.288 pts · 0 títulos)</strong> · <em>No integró el recorte de 20 clubes compradores, pero figura como vendedor en 8 traspasos donde cobró el «Impuesto Premier» a sus rivales:</em>',
    deals: [
      { jugador: "Kyle Walker",     dest: "Man City",       temp: "17/18", paid: 52.7, est: 30.0, overpay: 22.7, def: 76 },
      { jugador: "Oliver Skipp",    dest: "Leicester",      temp: "24/25", paid: 23.5, est: 15.0, overpay: 8.5,  def: 57 },
      { jugador: "Andros Townsend", dest: "Newcastle",      temp: "15/16", paid: 15.7, est: 8.0,  overpay: 7.7,  def: 96 }
    ]
  };

  const CHILE_PLAYERS = [
    // ★ GENERACIÓN DORADA DE CHILE (PEAK HISTÓRICO TRANSFERMARKT — NO VALOR ACTUAL)
    { id: "alexis_peak",    name: "Alexis Sánchez",       club: "Arsenal / Man Utd (Peak 2018)",      group: "Generación Dorada",     pos: "Delantero / Extremo", age: 29, tm: 70.0, isPeak: true, peakNote: "Peak histórico Transfermarkt (mayo 2018)" },
    { id: "vidal_peak",     name: "Arturo Vidal",         club: "Juventus / Bayern (Peak 2014–16)",   group: "Generación Dorada",     pos: "Mediocentro",         age: 27, tm: 45.0, isPeak: true, peakNote: "Peak histórico Transfermarkt (2014–2016)" },
    { id: "aranguiz_peak",  name: "Charles Aránguiz",     club: "Bayer Leverkusen (Peak 2019)",       group: "Generación Dorada",     pos: "Mediocentro",         age: 30, tm: 15.0, isPeak: true, peakNote: "Peak histórico Transfermarkt (2019)" },
    { id: "bravo_peak",     name: "Claudio Bravo",        club: "FC Barcelona (Peak 2015)",           group: "Generación Dorada",     pos: "Arquero",             age: 32, tm: 15.0, isPeak: true, peakNote: "Peak histórico Transfermarkt (2015)" },
    { id: "medel_peak",     name: "Gary Medel",           club: "Cardiff / Inter (Peak 2014)",        group: "Generación Dorada",     pos: "Defensa / Pivote",    age: 27, tm: 14.0, isPeak: true, peakNote: "Peak histórico Transfermarkt (2014)" },
    { id: "isla_peak",      name: "Mauricio Isla",        club: "Udinese / Juventus (Peak 2012)",     group: "Generación Dorada",     pos: "Lateral derecho",     age: 24, tm: 14.0, isPeak: true, peakNote: "Peak histórico Transfermarkt (2012)" },
    { id: "vargas_peak",    name: "Eduardo Vargas",       club: "Napoli / Valencia (Peak 2014)",      group: "Generación Dorada",     pos: "Delantero centro",    age: 24, tm: 12.0, isPeak: true, peakNote: "Peak histórico Transfermarkt (2014)" },
    { id: "matias_peak",    name: "Matías Fernández",     club: "Villarreal CF (Peak 2008)",          group: "Generación Dorada",     pos: "Mediapunta",          age: 22, tm: 11.0, isPeak: true, peakNote: "Peak histórico Transfermarkt (2008)" },
    { id: "valdivia_peak",  name: "Jorge Valdivia",       club: "Palmeiras (Peak 2010)",              group: "Generación Dorada",     pos: "Mediapunta",          age: 26, tm: 6.0,  isPeak: true, peakNote: "Peak histórico Transfermarkt (2010)" },
    { id: "mdiaz_peak",     name: "Marcelo Díaz",         club: "Hamburgo / Celta (Peak 2015)",       group: "Generación Dorada",     pos: "Pivote",              age: 28, tm: 4.5,  isPeak: true, peakNote: "Peak histórico Transfermarkt (2015)" },
    { id: "bose_peak",      name: "Jean Beausejour",      club: "Wigan Athletic (Peak 2012)",         group: "Generación Dorada",     pos: "Lateral izquierdo",   age: 28, tm: 4.0,  isPeak: true, peakNote: "Peak histórico Transfermarkt (2012)" },

    // LIGA DE PRIMERA DE CHILE (TASACIÓN VIGENTE TRANSFERMARKT)
    { id: "cepeda",         name: "Lucas Cepeda",         club: "Colo-Colo",                          group: "Colo-Colo",             pos: "Extremo izquierdo",   age: 23, tm: 3.5 },
    { id: "assadi",         name: "Lucas Assadi",         club: "Universidad de Chile",               group: "Universidad de Chile",  pos: "Mediapunta / Extremo",age: 22, tm: 3.0 },
    { id: "vpizarro",       name: "Vicente Pizarro",      club: "Colo-Colo",                          group: "Colo-Colo",             pos: "Mediocentro",         age: 23, tm: 3.0 },
    { id: "hormazabal",     name: "Fabián Hormazábal",    club: "Universidad de Chile",               group: "Universidad de Chile",  pos: "Lateral derecho",     age: 29, tm: 2.5 },
    { id: "giani",          name: "Justo Giani",          club: "Universidad Católica",               group: "Universidad Católica",  pos: "Mediapunta",          age: 26, tm: 2.5 },
    { id: "altamirano",     name: "Javier Altamirano",    club: "Universidad de Chile",               group: "Universidad de Chile",  pos: "Volante ofensivo",    age: 26, tm: 2.3 },
    { id: "mromero",        name: "Maximiliano Romero",   club: "Colo-Colo",                          group: "Colo-Colo",             pos: "Delantero centro",    age: 27, tm: 2.2 },
    { id: "dgonzalez",      name: "Daniel González",      club: "Universidad Católica",               group: "Universidad Católica",  pos: "Defensa central",     age: 24, tm: 1.8 },
    { id: "fcalderon",      name: "Franco Calderón",      club: "Universidad de Chile",               group: "Universidad de Chile",  pos: "Defensa central",     age: 27, tm: 1.8 },
    { id: "mmorales",       name: "Marcelo Morales",      club: "Universidad de Chile",               group: "Universidad de Chile",  pos: "Lateral izquierdo",   age: 22, tm: 1.8 },
    { id: "saldivia",       name: "Alan Saldivia",        club: "Colo-Colo",                          group: "Colo-Colo",             pos: "Defensa central",     age: 23, tm: 1.8 },
    { id: "mguerrero",      name: "Maximiliano Guerrero", club: "Universidad de Chile",               group: "Universidad de Chile",  pos: "Extremo derecho",     age: 26, tm: 1.5 },
    { id: "vmendez",        name: "Víctor Méndez",        club: "Colo-Colo",                          group: "Colo-Colo",             pos: "Mediocentro",         age: 26, tm: 1.2 },
    { id: "cmontes",        name: "Clemente Montes",      club: "Universidad Católica",               group: "Universidad Católica",  pos: "Extremo",             age: 24, tm: 1.2 },
    { id: "bcabrera",       name: "Bruno Cabrera",        club: "Coquimbo Unido",                     group: "Otros",                 pos: "Defensa central",     age: 28, tm: 1.2 },
    { id: "bchandia",       name: "Benjamín Chandía",     club: "Coquimbo Unido",                     group: "Otros",                 pos: "Extremo izquierdo",   age: 23, tm: 1.0 },
    { id: "jabrigo",        name: "Joe Abrigo",           club: "Palestino",                          group: "Otros",                 pos: "Volante ofensivo",    age: 30, tm: 0.9 },
    { id: "zampedri",       name: "Fernando Zampedri",    club: "Universidad Católica",               group: "Universidad Católica",  pos: "Delantero centro",    age: 38, tm: 0.8 }
  ];

  const SA_PRECEDENTS = [
    { jugador: "Aarón Anselmino", orig: "Boca Juniors (ARG)",   buyer: "Chelsea",        temp: "24/25", est: 3.0,  paid: 16.5, def: 450 },
    { jugador: "Deivid Washington",orig: "Santos (BRA)",        buyer: "Chelsea",        temp: "23/24", est: 4.0,  paid: 16.0, def: 300 },
    { jugador: "Enso González",   orig: "Libertad (PAR)",       buyer: "Wolves",         temp: "23/24", est: 1.9,  paid: 6.0,  def: 216 },
    { jugador: "Sebastián Coates",orig: "Nacional (URU)",       buyer: "Liverpool",      temp: "11/12", est: 2.5,  paid: 12.0, def: 380 },
    { jugador: "Jhon Durán",      orig: "Chicago Fire (MLS)",   buyer: "Aston Villa",    temp: "22/23", est: 6.0,  paid: 29.5, def: 392 },
    { jugador: "Ben Brereton Díaz",orig:"Nott'm Forest (CHI)",  buyer: "Blackburn",      temp: "18/19", est: 5.0,  paid: 8.3,  def: 66  },
    { jugador: "Matheus França",  orig: "Flamengo (BRA)",       buyer: "Crystal Palace", temp: "23/24", est: 9.0,  paid: 20.0, def: 122 },
    { jugador: "Vitor Reis",      orig: "Palmeiras (BRA)",      buyer: "Man City",       temp: "24/25", est: 14.0, paid: 37.0, def: 164 },
    { jugador: "Claudio Echeverri",orig:"River Plate (ARG)",    buyer: "Man City",       temp: "23/24", est: 12.0, paid: 18.5, def: 54  }
  ];

  /* ==========================================================================
     1. INTERACTIVE BIG SIX TRANSFER DOSSIER (CLICKABLE CARDS + 6 BIG SIX CLUBS)
     ========================================================================== */
  function renderDossierClub(clubName, fromCard) {
    document.querySelectorAll("[data-dossier-club]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-dossier-club") === clubName);
    });

    if (clubName === "Tottenham") {
      if ($("dossierClubTitle")) $("dossierClubTitle").textContent = TOTTENHAM_DOSSIER.title;
      if ($("dossierClubSummary")) $("dossierClubSummary").innerHTML = TOTTENHAM_DOSSIER.summary;
      if ($("dossierDealsGrid")) {
        $("dossierDealsGrid").innerHTML = TOTTENHAM_DOSSIER.deals.map(function (d, idx) {
          const estPct = Math.max(12, Math.min(88, Math.round((d.est / Math.max(1, d.paid)) * 100)));
          const overPct = 100 - estPct;
          return '<div class="deal-mini-card">' +
            '<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px;">' +
              '<strong style="font-family:var(--font-serif);font-size:17px;color:var(--ink-primary);">' + (idx + 1) + '. ' + d.jugador + '</strong>' +
              '<span class="tabular" style="font-size:11.5px;font-weight:700;color:var(--data-overpay);">+' + fmtM(d.overpay) + ' (+' + d.def + '%)</span>' +
            '</div>' +
            '<div style="font-family:var(--font-sans);font-size:12px;color:var(--ink-muted);margin-bottom:8px;">Venta: Tottenham → ' + d.dest + ' · Temp. ' + d.temp + '</div>' +
            '<div class="price-bar-track" style="height:8px;">' +
              '<div class="price-bar-est" style="width:' + estPct + '%;"></div>' +
              '<div class="price-bar-over" style="width:' + overPct + '%;"></div>' +
            '</div>' +
            '<div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:11px;color:var(--ink-muted);">' +
              '<span>Tasación: <strong style="color:var(--data-market);">' + fmtM(d.est) + '</strong></span>' +
              '<span>Pagado: <strong style="color:var(--ink-primary);">' + fmtM(d.paid) + '</strong></span>' +
            '</div>' +
          '</div>';
        }).join("");
      }
    } else {
      const c = CLUB_DATA.find(function (x) { return x.club === clubName; }) || CLUB_DATA[0];
      if ($("dossierClubTitle")) {
        $("dossierClubTitle").textContent = c.club + " — Top 3 fichajes con mayor sobreprecio (" + c.count + " operaciones auditadas)";
      }
      if ($("dossierClubSummary")) {
        $("dossierClubSummary").innerHTML =
          'Gasto total: <strong class="tabular">' + fmtM(c.paid) + '</strong> · ' +
          'Tasación real: <strong class="tabular" style="color:var(--data-market);">' + fmtM(c.est) + '</strong> · ' +
          'Sobreprecio acumulado: <strong class="tabular" style="color:var(--data-overpay);">+' + fmtM(c.overpay) + '</strong> (' + fmtP(c.avgDef) + ' recargo prom.)';
      }
      if ($("dossierDealsGrid")) {
        $("dossierDealsGrid").innerHTML = c.topDeals.map(function (d, idx) {
          const estPct = Math.max(12, Math.min(88, Math.round((d.est / Math.max(1, d.paid)) * 100)));
          const overPct = 100 - estPct;
          return '<div class="deal-mini-card">' +
            '<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px;">' +
              '<strong style="font-family:var(--font-serif);font-size:17px;color:var(--ink-primary);">' + (idx + 1) + '. ' + d.jugador + '</strong>' +
              '<span class="tabular" style="font-size:11.5px;font-weight:700;color:var(--data-overpay);">+' + fmtM(d.overpay) + ' (+' + d.def + '%)</span>' +
            '</div>' +
            '<div style="font-family:var(--font-sans);font-size:12px;color:var(--ink-muted);margin-bottom:8px;">Origen: ' + d.orig + ' · Temporada ' + d.temp + '</div>' +
            '<div class="price-bar-track" style="height:8px;">' +
              '<div class="price-bar-est" style="width:' + estPct + '%;"></div>' +
              '<div class="price-bar-over" style="width:' + overPct + '%;"></div>' +
            '</div>' +
            '<div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:11px;color:var(--ink-muted);">' +
              '<span>Tasación: <strong style="color:var(--data-market);">' + fmtM(d.est) + '</strong></span>' +
              '<span>Pagado: <strong style="color:var(--ink-primary);">' + fmtM(d.paid) + '</strong></span>' +
            '</div>' +
          '</div>';
        }).join("");
      }
    }

    if (fromCard && $("clubExplorerBox")) {
      const box = $("clubExplorerBox");
      box.classList.remove("flash-highlight");
      void box.offsetWidth;
      box.classList.add("flash-highlight");
      const rect = box.getBoundingClientRect();
      if (rect.top > window.innerHeight - 120 || rect.bottom < 80) {
        box.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }

  document.querySelectorAll("[data-dossier-club]").forEach(function (el) {
    el.addEventListener("click", function () {
      const isCard = el.classList.contains("player-dossier-card");
      renderDossierClub(el.getAttribute("data-dossier-club"), isCard);
    });
  });
  renderDossierClub("Chelsea", false);

  /* ==========================================================================
     TOOLTIP HELPER
     ========================================================================== */
  function bindTips(wrap, items, getTip) {
    if (!wrap) return;
    wrap.querySelectorAll("[data-tip]").forEach(function (el) {
      const idx = Number(el.getAttribute("data-tip"));
      const fn = function (e) {
        const t = getTip(items[idx]);
        if (t) showTip(e, t[0], t[1]);
      };
      el.addEventListener("mouseenter", fn);
      el.addEventListener("mousemove", posTip);
      el.addEventListener("mouseleave", hideTip);
      el.addEventListener("click", fn);
    });
  }

  /* ==========================================================================
     2. CAPÍTULO 01 — DIEGO VALENZUELA (5 GRÁFICOS SEPARADOS + PUNTAJES PREMIER)
     ========================================================================== */
  function updateInsp(c) {
    if (!c || !$("inspClubName")) return;
    $("inspClubName").textContent = c.club;
    $("inspClubStats").innerHTML =
      'Tasación real: <strong class="tabular" style="color:var(--data-market);">' + fmtM(c.est) + '</strong> → ' +
      'Pagado: <strong class="tabular" style="color:var(--ink-primary);">' + fmtM(c.paid) + '</strong> · ' +
      'Sobreprecio neto: <strong class="tabular" style="color:var(--data-overpay);">+' + fmtM(c.overpay) + '</strong> (' + fmtP(c.avgDef) + ' recargo prom. en ' + c.count + ' fichajes)';
    $("inspClubDeals").innerHTML =
      'Mayor desvío: <strong style="color:var(--ink-primary);">' + c.topDeals[0].jugador + '</strong> (<span class="tabular" style="color:var(--data-overpay);">+' + fmtM(c.topDeals[0].overpay) + ' / +' + c.topDeals[0].def + '%</span>)';
  }
  updateInsp(CLUB_DATA[0]);

  // 1A: Brecha Dumbbell
  function renderChart01Dumbbell() {
    const wrap = $("chart01DumbbellWrap");
    const leg = $("chart01DumbbellLegend");
    if (!wrap) return;
    if (leg) {
      leg.innerHTML =
        '<span class="legend-item"><span class="legend-swatch" style="background:#1b6b63;border-radius:50%;"></span> Tasación real previa (Transfermarkt)</span>' +
        '<span class="legend-item"><span class="legend-swatch" style="background:#c82829;border-radius:50%;"></span> Monto efectivo pagado por el club</span>' +
        '<span class="legend-item"><span class="legend-swatch" style="background:rgba(200,40,41,0.45);height:4px;"></span> Brecha «Impuesto Premier» (+€M)</span>';
    }
    const sorted = CLUB_DATA.slice().sort(function (a, b) { return b.overpay - a.overpay; });
    const nMax = 3500;
    const W = 900, H = 590, pL = 132, pR = 105, pT = 22, pB = 38, pW = W - pL - pR;
    const step = (H - pT - pB) / sorted.length;
    const out = ['<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Gráfico de brecha: Tasación Real vs Monto Pagado por club">'];
    for (let t = 0; t <= 7; t++) {
      const v = 500 * t;
      const x = pL + (v / nMax) * pW;
      out.push(
        '<line x1="' + x.toFixed(1) + '" y1="' + pT + '" x2="' + x.toFixed(1) + '" y2="' + (H - pB) + '" stroke="#e4dfd4" stroke-dasharray="' + (t === 0 ? '0' : '3 3') + '"/>' +
        '<text x="' + x.toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" fill="#5c646c" font-size="11" font-family="JetBrains Mono, monospace">€' + v + 'M</text>'
      );
    }
    sorted.forEach(function (c, i) {
      const y = pT + i * step + step / 2;
      const xEst = pL + (c.est / nMax) * pW;
      const xPaid = pL + (c.paid / nMax) * pW;
      out.push(
        '<g data-tip="' + i + '" style="cursor:pointer;">' +
        '<rect class="row-hover-bg" x="0" y="' + (pT + i * step) + '" width="' + W + '" height="' + step.toFixed(1) + '" fill="transparent"/>' +
        '<line x1="' + pL + '" y1="' + y.toFixed(1) + '" x2="' + (W - pR) + '" y2="' + y.toFixed(1) + '" stroke="#f0ece3"/>' +
        '<text x="' + (pL - 12) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" fill="#111417" font-size="12.5" font-weight="600" font-family="Inter, sans-serif">' + c.club + '</text>' +
        '<line x1="' + xEst.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + xPaid.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="#c82829" stroke-width="4.5" stroke-opacity="0.45" stroke-linecap="round"/>' +
        '<circle cx="' + xEst.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="5" fill="#1b6b63" stroke="#ffffff" stroke-width="1.2"/>' +
        '<circle cx="' + xPaid.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="5.5" fill="#c82829" stroke="#ffffff" stroke-width="1.2"/>' +
        '<text x="' + (xPaid + 10).toFixed(1) + '" y="' + (y + 4).toFixed(1) + '" fill="#c82829" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace">+' + fmtM(c.overpay) + '</text>' +
        '</g>'
      );
    });
    out.push('</svg>');
    wrap.innerHTML = out.join("");
    bindTips(wrap, sorted, function (c) {
      updateInsp(c);
      return [
        c.club + " · Brecha de Fichajes",
        [
          'Tasación técnica previa: <strong class="tabular" style="color:#78d2c9;">' + fmtM(c.est) + '</strong>',
          'Desembolso real pagado: <strong class="tabular" style="color:#ffffff;">' + fmtM(c.paid) + '</strong>',
          'Sobreprecio neto («Impuesto Premier»): <strong class="tabular" style="color:#ff8080;">+' + fmtM(c.overpay) + '</strong>',
          'Recargo promedio por operación: <strong class="tabular">' + fmtP(c.avgDef) + '</strong> (' + c.count + ' fichajes)'
        ]
      ];
    });
  }

  // 1B: Matriz 4 Cuadrantes con Escudos
  function renderChart01Scatter() {
    const wrap = $("chart01ScatterWrap");
    const leg = $("chart01ScatterLegend");
    if (!wrap) return;
    if (leg) {
      leg.innerHTML =
        '<span class="legend-item"><span class="legend-swatch" style="background:#c82829;border-radius:50%;"></span> Borde rojo: Big Six (Alto presupuesto)</span>' +
        '<span class="legend-item"><span class="legend-swatch" style="background:#1b6b63;border-radius:50%;"></span> Borde verde: Resto de la liga («Impuesto de supervivencia»)</span>' +
        '<span class="legend-item" style="color:var(--ink-muted);">Pasa el cursor sobre cada escudo para ver el club y sus métricas</span>';
    }
    const W = 900, H = 505, pL = 76, pR = 38, pT = 36, pB = 58, pW = W - pL - pR, pH = H - pT - pB;
    const maxX = 3200, maxY = 315;
    const xS = function (v) { return pL + (v / maxX) * pW; };
    const yS = function (v) { return pT + pH - (v / maxY) * pH; };
    const avgPaid = 992.1, avgRec = 117.4;
    const out = ['<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Matriz de dispersión con escudos de clubes: Gasto Total vs Recargo Porcentual Promedio">'];
    for (let gx = 0; gx <= 4; gx++) {
      const vx = gx * 800, x = xS(vx);
      out.push('<line x1="' + x.toFixed(1) + '" y1="' + pT + '" x2="' + x.toFixed(1) + '" y2="' + (H - pB) + '" stroke="#e4dfd4"/><text x="' + x.toFixed(1) + '" y="' + (H - 26) + '" text-anchor="middle" fill="#5c646c" font-size="11" font-family="JetBrains Mono, monospace">€' + vx + 'M</text>');
    }
    for (let gy = 0; gy <= 5; gy++) {
      const vy = gy * 60, y = yS(vy);
      out.push('<line x1="' + pL + '" y1="' + y.toFixed(1) + '" x2="' + (W - pR) + '" y2="' + y.toFixed(1) + '" stroke="#e4dfd4"/><text x="' + (pL - 10) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" fill="#5c646c" font-size="11" font-family="JetBrains Mono, monospace">' + vy + '%</text>');
    }
    out.push(
      '<text x="' + (pL + pW / 2).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle" fill="#5c646c" font-size="10.5" font-weight="700" font-family="Inter, sans-serif">GASTO TOTAL DESEMBOLSADO EN FICHAJES (€M) →</text>' +
      '<text x="16" y="' + (pT + pH / 2).toFixed(1) + '" text-anchor="middle" fill="#5c646c" font-size="10.5" font-weight="700" font-family="Inter, sans-serif" transform="rotate(-90 16 ' + (pT + pH / 2).toFixed(1) + ')">RECARGO PROMEDIO POR OPERACIÓN (%) →</text>'
    );
    const qX = xS(avgPaid), qY = yS(avgRec);
    out.push(
      '<line x1="' + qX.toFixed(1) + '" y1="' + pT + '" x2="' + qX.toFixed(1) + '" y2="' + (H - pB) + '" stroke="#878f97" stroke-dasharray="5 4" stroke-width="1.3"/>' +
      '<line x1="' + pL + '" y1="' + qY.toFixed(1) + '" x2="' + (W - pR) + '" y2="' + qY.toFixed(1) + '" stroke="#878f97" stroke-dasharray="5 4" stroke-width="1.3"/>' +
      '<text x="' + (W - pR - 8) + '" y="' + (pT + 16) + '" text-anchor="end" fill="#c82829" font-size="10.5" font-weight="700" font-family="Inter, sans-serif">CUADRANTE I · OPULENCIA HIPERINFLADA (MAN UTD / CHELSEA)</text>' +
      '<text x="' + (pL + 10) + '" y="' + (pT + 16) + '" text-anchor="start" fill="#1b6b63" font-size="10.5" font-weight="700" font-family="Inter, sans-serif">CUADRANTE II · IMPUESTO DE SUPERVIVENCIA (MEDIA TABLA)</text>' +
      '<text x="' + (W - pR - 8) + '" y="' + (H - pB - 10) + '" text-anchor="end" fill="#5c646c" font-size="10.5" font-weight="600" font-family="Inter, sans-serif">CUADRANTE III · ALTO VOLUMEN CON MENOR RECARGO % (MAN CITY / LIVERPOOL / ARSENAL)</text>'
    );
    const bigSix = new Set(["Chelsea", "Man Utd", "Man City", "Liverpool", "Arsenal", "Tottenham"]);
    const nodes = CLUB_DATA.map(function (c, i) {
      const ox = xS(c.paid), oy = yS(c.avgDef);
      return { c: c, i: i, ox: ox, oy: oy, x: ox, y: oy, r: 14 };
    });
    for (let iter = 0; iter < 40; iter++) {
      for (let a = 0; a < nodes.length; a++) {
        for (let b = a + 1; b < nodes.length; b++) {
          const na = nodes[a], nb = nodes[b];
          let dx = nb.x - na.x, dy = nb.y - na.y;
          let dist = Math.sqrt(dx * dx + dy * dy);
          const minD = na.r + nb.r + 3;
          if (dist < minD) {
            if (dist < 0.1) { dx = (b - a) * 0.5; dy = 0.5; dist = 0.7; }
            const push = (minD - dist) * 0.5;
            const ux = dx / dist, uy = dy / dist;
            na.x = Math.max(pL + na.r, Math.min(W - pR - na.r, na.x - ux * push));
            na.y = Math.max(pT + na.r, Math.min(H - pB - na.r, na.y - uy * push));
            nb.x = Math.max(pL + nb.r, Math.min(W - pR - nb.r, nb.x + ux * push));
            nb.y = Math.max(pT + nb.r, Math.min(H - pB - nb.r, nb.y + uy * push));
          }
        }
      }
    }
    nodes.forEach(function (n) {
      const dShift = Math.sqrt((n.x - n.ox) * (n.x - n.ox) + (n.y - n.oy) * (n.y - n.oy));
      if (dShift > 4) {
        out.push(
          '<line x1="' + n.ox.toFixed(1) + '" y1="' + n.oy.toFixed(1) + '" x2="' + n.x.toFixed(1) + '" y2="' + n.y.toFixed(1) + '" stroke="#878f97" stroke-width="1" stroke-dasharray="2 2"/>' +
          '<circle cx="' + n.ox.toFixed(1) + '" cy="' + n.oy.toFixed(1) + '" r="2.2" fill="#5c646c"/>'
        );
      }
    });
    const pillsOut = [];
    nodes.forEach(function (n) {
      const c = n.c, i = n.i, cx = n.x, cy = n.y, r = n.r;
      const col = bigSix.has(c.club) ? "#c82829" : "#1b6b63";
      const badge = CLUB_BADGES[c.club] || { code: "t8", abbr: c.club.slice(0, 3).toUpperCase() };
      const imgSize = (r * 1.5).toFixed(1);
      const imgX = (cx - r * 0.75).toFixed(1);
      const imgY = (cy - r * 0.75).toFixed(1);
      const badgeUrl = "https://resources.premierleague.com/premierleague/badges/70/" + badge.code + ".png";
      const lblW = Math.max(66, c.club.length * 7.4 + 16);
      const pillX = Math.max(pL, Math.min(W - pR - lblW, cx - lblW / 2));
      const lblY = cy - r - 24 < pT ? cy + r + 6 : cy - r - 24;
      out.push(
        '<g class="scatter-club-node" data-tip="' + i + '" data-pill-id="scatterPill' + i + '" style="cursor:pointer;">' +
        '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + (r + 1.5).toFixed(1) + '" fill="#ffffff" stroke="' + col + '" stroke-width="2.2"/>' +
        '<image href="' + badgeUrl + '" x="' + imgX + '" y="' + imgY + '" width="' + imgSize + '" height="' + imgSize + '" preserveAspectRatio="xMidYMid meet"/>' +
        '</g>'
      );
      pillsOut.push(
        '<g id="scatterPill' + i + '" class="scatter-hover-pill" style="display:none;pointer-events:none;">' +
          '<rect x="' + pillX.toFixed(1) + '" y="' + lblY.toFixed(1) + '" width="' + lblW.toFixed(1) + '" height="19" rx="4" fill="#111417" stroke="' + col + '" stroke-width="1.2"/>' +
          '<text x="' + (pillX + lblW / 2).toFixed(1) + '" y="' + (lblY + 13).toFixed(1) + '" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="Inter, sans-serif">' + c.club + '</text>' +
        '</g>'
      );
    });
    out.push(pillsOut.join(""));
    out.push('</svg>');
    wrap.innerHTML = out.join("");
    function hideAllScatterPills() {
      wrap.querySelectorAll(".scatter-hover-pill").forEach(function (p) { p.style.display = "none"; });
    }
    wrap.querySelectorAll(".scatter-club-node").forEach(function (node) {
      const pillId = node.getAttribute("data-pill-id");
      node.addEventListener("mouseenter", function () {
        hideAllScatterPills();
        const pill = $(pillId);
        if (pill) pill.style.display = "block";
      });
      node.addEventListener("mouseleave", hideAllScatterPills);
    });
    const svgEl = wrap.querySelector("svg");
    if (svgEl) svgEl.addEventListener("mouseleave", hideAllScatterPills);
    bindTips(wrap, CLUB_DATA, function (c) {
      updateInsp(c);
      return [
        c.club + " · Matriz Gasto vs. Recargo",
        [
          'Gasto total desembolsado: <strong class="tabular">' + fmtM(c.paid) + '</strong> (' + c.count + ' operaciones)',
          'Recargo promedio por operación: <strong class="tabular" style="color:#ff8080;">' + fmtP(c.avgDef) + '</strong>',
          'Sobreprecio neto acumulado: <strong class="tabular">+' + fmtM(c.overpay) + '</strong>'
        ]
      ];
    });
  }

  // 1C & 1D: Separate Ranking Bars (Sobreprecio €M & Recargo %)
  function renderChart01Ranking(metricKey, wrapId, legId) {
    const wrap = $(wrapId);
    const leg = $(legId);
    if (!wrap) return;
    const isPct = metricKey === "avgDef";
    const avgVal = isPct ? 117.4 : 227.8;
    if (leg) {
      leg.innerHTML =
        '<span class="legend-item"><span class="legend-swatch" style="background:#c82829;"></span> Sobre el promedio</span>' +
        '<span class="legend-item"><span class="legend-swatch" style="background:#1b6b63;"></span> Bajo el promedio (' + (isPct ? "117,4%" : "€227,8M") + ')</span>';
    }
    const sorted = CLUB_DATA.slice().sort(function (a, b) { return b[metricKey] - a[metricKey]; });
    const max = sorted[0][metricKey] || 1;
    const u = isPct ? 50 : 100;
    const nMax = Math.ceil(max / u) * u;
    const W = 540, H = 560, pL = 114, pR = 72, pT = 24, pB = 34, pW = W - pL - pR;
    const step = (H - pT - pB) / sorted.length, bH = step * 0.66;
    const out = ['<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Ranking por club">'];
    for (let t = 0; t <= 4; t++) {
      const v = (nMax / 4) * t;
      const x = pL + (v / nMax) * pW;
      out.push(
        '<line x1="' + x.toFixed(1) + '" y1="' + pT + '" x2="' + x.toFixed(1) + '" y2="' + (H - pB) + '" stroke="#e4dfd4"/>' +
        '<text x="' + x.toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" fill="#5c646c" font-size="10.5" font-family="JetBrains Mono, monospace">' +
        (isPct ? Math.round(v) + "%" : "€" + Math.round(v) + "M") + '</text>'
      );
    }
    sorted.forEach(function (c, i) {
      const val = c[metricKey];
      const bw = Math.max(3, (val / nMax) * pW);
      const y = pT + i * step + (step - bH) / 2;
      const col = val >= avgVal ? "#c82829" : "#1b6b63";
      out.push(
        '<g data-tip="' + i + '" style="cursor:pointer;">' +
        '<rect class="row-hover-bg" x="0" y="' + (pT + i * step) + '" width="' + W + '" height="' + step.toFixed(1) + '" fill="transparent"/>' +
        '<text x="' + (pL - 10) + '" y="' + (y + bH / 2 + 4).toFixed(1) + '" text-anchor="end" fill="#111417" font-size="11.5" font-weight="600" font-family="Inter, sans-serif">' + c.club + '</text>' +
        '<rect x="' + pL + '" y="' + y.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bH.toFixed(1) + '" rx="2" fill="' + col + '"/>' +
        '<text x="' + (pL + bw + 6).toFixed(1) + '" y="' + (y + bH / 2 + 4).toFixed(1) + '" fill="#262b30" font-size="10.5" font-weight="600" font-family="JetBrains Mono, monospace">' +
        (isPct ? fmtP(val) : fmtM(val)) + '</text></g>'
      );
    });
    const xAvg = pL + (avgVal / nMax) * pW;
    out.push(
      '<line x1="' + xAvg.toFixed(1) + '" y1="' + pT + '" x2="' + xAvg.toFixed(1) + '" y2="' + (H - pB) + '" stroke="#111417" stroke-dasharray="5 4" stroke-width="1.5"/>' +
      '<text x="' + (xAvg + 5).toFixed(1) + '" y="' + (pT + 11) + '" fill="#111417" font-size="10" font-weight="700" font-family="Inter, sans-serif">PROM: ' + (isPct ? "117,4%" : "€227,8M") + '</text>'
    );
    out.push('</svg>');
    wrap.innerHTML = out.join("");
    bindTips(wrap, sorted, function (c) {
      updateInsp(c);
      return [
        c.club,
        [
          'Sobreprecio acumulado: <strong class="tabular" style="color:#ff8080;">' + fmtM(c.overpay) + '</strong>',
          'Recargo promedio: <strong class="tabular">' + fmtP(c.avgDef) + '</strong>',
          'Sobrecosto ponderado: <span class="tabular">' + fmtP(c.weightedPct) + '</span>',
          'Total pagado: <span class="tabular">' + fmtM(c.paid) + '</span> (' + c.count + ' fichajes)'
        ]
      ];
    });
  }

  // 1E: NUEVO GRÁFICO PUNTAJES PREMIER (2005–2025) + EFICIENCIA DEPORTIVA
  let ptsMode = "points";
  function renderChart01Points() {
    const wrap = $("chart01PointsWrap");
    const leg = $("chart01PointsLegend");
    if (!wrap) return;
    const bigSix = new Set(["Man City", "Liverpool", "Man Utd", "Chelsea", "Arsenal", "Tottenham"]);

    if (ptsMode === "efficiency") {
      if (leg) {
        leg.innerHTML =
          '<span class="legend-item"><span class="legend-swatch" style="background:#c82829;border-radius:50%;"></span> Big Six (incluye títulos Premier)</span>' +
          '<span class="legend-item"><span class="legend-swatch" style="background:#1b6b63;border-radius:50%;"></span> Resto de clubes auditados (más abajo a la derecha = más eficiente)</span>';
      }
      const joined = [];
      POINTS_DATA.forEach(function (p) {
        const cd = CLUB_DATA.find(function (c) { return c.club === p.club; });
        if (cd) joined.push({ p: p, c: cd });
      });
      const W = 900, H = 475, pL = 78, pR = 40, pT = 32, pB = 60, pW = W - pL - pR, pH = H - pT - pB;
      const maxX = 1650, maxY = 900;
      const xS = function (v) { return pL + (v / maxX) * pW; };
      const yS = function (v) { return pT + pH - (v / maxY) * pH; };
      const out = ['<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Eficiencia deportiva: Puntos acumulados vs Sobreprecio pagado">'];
      for (let gx = 0; gx <= 4; gx++) {
        const vx = gx * 400, x = xS(vx);
        out.push('<line x1="' + x.toFixed(1) + '" y1="' + pT + '" x2="' + x.toFixed(1) + '" y2="' + (H - pB) + '" stroke="#e4dfd4"/><text x="' + x.toFixed(1) + '" y="' + (H - 28) + '" text-anchor="middle" fill="#5c646c" font-size="11" font-family="JetBrains Mono, monospace">' + vx + ' pts</text>');
      }
      for (let gy = 0; gy <= 4; gy++) {
        const vy = gy * 225, y = yS(vy);
        out.push('<line x1="' + pL + '" y1="' + y.toFixed(1) + '" x2="' + (W - pR) + '" y2="' + y.toFixed(1) + '" stroke="#e4dfd4"/><text x="' + (pL - 10) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" fill="#5c646c" font-size="11" font-family="JetBrains Mono, monospace">€' + vy + 'M</text>');
      }
      out.push(
        '<text x="' + (pL + pW / 2).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" fill="#5c646c" font-size="10.5" font-weight="700" font-family="Inter, sans-serif">PUNTOS ACUMULADOS EN PREMIER LEAGUE (2005–2025) →</text>' +
        '<text x="16" y="' + (pT + pH / 2).toFixed(1) + '" text-anchor="middle" fill="#5c646c" font-size="10.5" font-weight="700" font-family="Inter, sans-serif" transform="rotate(-90 16 ' + (pT + pH / 2).toFixed(1) + ')">SOBREPRECIO ACUMULADO (€M) →</text>'
      );
      out.push(
        '<text x="' + (W - pR - 6) + '" y="' + (pT + 14) + '" text-anchor="end" fill="#c82829" font-size="10.5" font-weight="700" font-family="Inter, sans-serif">ALTO PUNTAJE PERO SOBREPRECIO EXTREMO (CHELSEA / MAN UTD / MAN CITY)</text>' +
        '<text x="' + (W - pR - 6) + '" y="' + (H - pB - 10) + '" text-anchor="end" fill="#1b6b63" font-size="10.5" font-weight="700" font-family="Inter, sans-serif">MAYOR EFICIENCIA: PUNTOS DE ÉLITE CON MENOR SOBREPRECIO (LIVERPOOL / ARSENAL)</text>'
      );
      const nodes = joined.map(function (it, i) {
        const ox = xS(it.p.pts), oy = yS(it.c.overpay);
        return { it: it, i: i, ox: ox, oy: oy, x: ox, y: oy, r: 14 };
      });
      for (let iter = 0; iter < 35; iter++) {
        for (let a = 0; a < nodes.length; a++) {
          for (let b = a + 1; b < nodes.length; b++) {
            const na = nodes[a], nb = nodes[b];
            let dx = nb.x - na.x, dy = nb.y - na.y;
            let dist = Math.sqrt(dx * dx + dy * dy);
            const minD = na.r + nb.r + 3;
            if (dist < minD) {
              if (dist < 0.1) { dx = 0.5; dy = 0.5; dist = 0.7; }
              const push = (minD - dist) * 0.5;
              const ux = dx / dist, uy = dy / dist;
              na.x = Math.max(pL + na.r, Math.min(W - pR - na.r, na.x - ux * push));
              na.y = Math.max(pT + na.r, Math.min(H - pB - na.r, na.y - uy * push));
              nb.x = Math.max(pL + nb.r, Math.min(W - pR - nb.r, nb.x + ux * push));
              nb.y = Math.max(pT + nb.r, Math.min(H - pB - nb.r, nb.y + uy * push));
            }
          }
        }
      }
      const pillsOut = [];
      nodes.forEach(function (n) {
        const p = n.it.p, c = n.it.c, i = n.i, cx = n.x, cy = n.y, r = n.r;
        const col = bigSix.has(p.club) ? "#c82829" : "#1b6b63";
        const badge = CLUB_BADGES[p.club] || { code: "t8" };
        const imgSize = (r * 1.5).toFixed(1);
        const badgeUrl = "https://resources.premierleague.com/premierleague/badges/70/" + badge.code + ".png";
        const lblW = Math.max(66, p.club.length * 7.4 + 16);
        const pillX = Math.max(pL, Math.min(W - pR - lblW, cx - lblW / 2));
        const lblY = cy - r - 24 < pT ? cy + r + 6 : cy - r - 24;
        out.push(
          '<g class="pts-eff-node" data-tip="' + i + '" data-pill-id="ptsEffPill' + i + '" style="cursor:pointer;">' +
          '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + (r + 1.5).toFixed(1) + '" fill="#ffffff" stroke="' + col + '" stroke-width="2.2"/>' +
          '<image href="' + badgeUrl + '" x="' + (cx - r * 0.75).toFixed(1) + '" y="' + (cy - r * 0.75).toFixed(1) + '" width="' + imgSize + '" height="' + imgSize + '" preserveAspectRatio="xMidYMid meet"/>' +
          '</g>'
        );
        pillsOut.push(
          '<g id="ptsEffPill' + i + '" class="pts-hover-pill" style="display:none;pointer-events:none;">' +
            '<rect x="' + pillX.toFixed(1) + '" y="' + lblY.toFixed(1) + '" width="' + lblW.toFixed(1) + '" height="19" rx="4" fill="#111417" stroke="' + col + '" stroke-width="1.2"/>' +
            '<text x="' + (pillX + lblW / 2).toFixed(1) + '" y="' + (lblY + 13).toFixed(1) + '" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="Inter, sans-serif">' + p.club + '</text>' +
          '</g>'
        );
      });
      out.push(pillsOut.join(""));
      out.push('</svg>');
      wrap.innerHTML = out.join("");
      function hideEffPills() {
        wrap.querySelectorAll(".pts-hover-pill").forEach(function (el) { el.style.display = "none"; });
      }
      wrap.querySelectorAll(".pts-eff-node").forEach(function (node) {
        const pid = node.getAttribute("data-pill-id");
        node.addEventListener("mouseenter", function () {
          hideEffPills();
          const pill = $(pid);
          if (pill) pill.style.display = "block";
        });
        node.addEventListener("mouseleave", hideEffPills);
      });
      const svgEl = wrap.querySelector("svg");
      if (svgEl) svgEl.addEventListener("mouseleave", hideEffPills);
      bindTips(wrap, joined, function (it) {
        const costPerPt = (it.c.overpay / Math.max(1, it.p.pts)).toFixed(2);
        return [
          it.p.full + " · Eficiencia Deportiva",
          [
            'Puntos acumulados (2005–2025): <strong class="tabular" style="color:#78d2c9;">' + it.p.pts.toLocaleString("es-CL") + ' pts</strong> (' + it.p.seasons + ' temp.)',
            'Sobreprecio acumulado pagado: <strong class="tabular" style="color:#ff8080;">+' + fmtM(it.c.overpay) + '</strong>',
            'Sobreprecio por cada punto obtenido: <strong class="tabular">€' + costPerPt + 'M / punto</strong>',
            'Títulos de Premier League ganados: <strong class="tabular">' + it.p.titles + '</strong>'
          ]
        ];
      });
      return;
    }

    // Default view: Points & Titles Top 20 horizontal bars
    if (leg) {
      leg.innerHTML =
        '<span class="legend-item"><span class="legend-swatch" style="background:#c82829;"></span> Big Six</span>' +
        '<span class="legend-item"><span class="legend-swatch" style="background:#1b6b63;"></span> Resto de la tabla histórica</span>' +
        '<span class="legend-item"><span class="legend-swatch" style="background:#c47f17;border-radius:50%;"></span> Títulos Premier League ganados en el período</span>';
    }
    const maxPts = 1650;
    const W = 900, H = 590, pL = 156, pR = 160, pT = 22, pB = 38, pW = W - pL - pR;
    const step = (H - pT - pB) / POINTS_DATA.length, bH = step * 0.66;
    const out = ['<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Tabla histórica de puntos acumulados en la Premier League (2005–2025)">'];
    for (let t = 0; t <= 4; t++) {
      const v = t * 400;
      const x = pL + (v / maxPts) * pW;
      out.push(
        '<line x1="' + x.toFixed(1) + '" y1="' + pT + '" x2="' + x.toFixed(1) + '" y2="' + (H - pB) + '" stroke="#e4dfd4"/>' +
        '<text x="' + x.toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" fill="#5c646c" font-size="11" font-family="JetBrains Mono, monospace">' + v + ' pts</text>'
      );
    }
    POINTS_DATA.forEach(function (p, i) {
      const bw = Math.max(4, (p.pts / maxPts) * pW);
      const y = pT + i * step + (step - bH) / 2;
      const col = bigSix.has(p.club) ? "#c82829" : "#1b6b63";
      const trophySpan = p.titles > 0 ? '<tspan fill="#c47f17" font-family="Inter, sans-serif" font-size="10.5">  ·  ★ ' + p.titles + (p.titles === 1 ? ' título' : ' títulos') + '</tspan>' : '';
      out.push(
        '<g data-tip="' + i + '" style="cursor:pointer;">' +
        '<rect class="row-hover-bg" x="0" y="' + (pT + i * step) + '" width="' + W + '" height="' + step.toFixed(1) + '" fill="transparent"/>' +
        '<text x="' + (pL - 12) + '" y="' + (y + bH / 2 + 4).toFixed(1) + '" text-anchor="end" fill="#111417" font-size="12" font-weight="' + (bigSix.has(p.club) ? '700' : '500') + '" font-family="Inter, sans-serif">' + p.rank + '. ' + p.full + '</text>' +
        '<rect x="' + pL + '" y="' + y.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bH.toFixed(1) + '" rx="2" fill="' + col + '"/>' +
        '<text x="' + (pL + bw + 8).toFixed(1) + '" y="' + (y + bH / 2 + 4).toFixed(1) + '" fill="#111417" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace">' + p.pts.toLocaleString("es-CL") + ' pts' + trophySpan + '</text>' +
        '</g>'
      );
    });
    out.push('</svg>');
    wrap.innerHTML = out.join("");
    bindTips(wrap, POINTS_DATA, function (p) {
      const cd = CLUB_DATA.find(function (c) { return c.club === p.club; });
      const lines = [
        'Puntos acumulados: <strong class="tabular" style="color:#78d2c9;">' + p.pts.toLocaleString("es-CL") + ' pts</strong> (' + p.seasons + ' temporadas)',
        'Promedio por temporada: <strong class="tabular">' + p.avg.toFixed(2).replace(".", ",") + ' pts/temp</strong>',
        'Títulos Premier League: <strong class="tabular" style="color:#ffd166;">' + p.titles + '</strong>'
      ];
      if (cd) {
        lines.push('Sobreprecio pagado en fichajes: <strong class="tabular" style="color:#ff8080;">+' + fmtM(cd.overpay) + '</strong>');
      } else if (p.club === "Tottenham") {
        lines.push('Valoración 2025: <strong class="tabular">€672,6M</strong> (6° del Big Six; no figura en la muestra de compras)');
      }
      return [p.rank + "° · " + p.full, lines];
    });
  }

  document.querySelectorAll("[data-pts-mode]").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll("[data-pts-mode]").forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      ptsMode = b.getAttribute("data-pts-mode");
      renderChart01Points();
    });
  });

  renderChart01Dumbbell();
  renderChart01Scatter();
  renderChart01Ranking("overpay", "chart01OverpayWrap", "chart01OverpayLegend");
  renderChart01Ranking("avgDef", "chart01AvgDefWrap", "chart01AvgDefLegend");
  renderChart01Points();

  /* ==========================================================================
     3. CAPÍTULO 02 — JUAN TAPIA (3 GRÁFICOS SEPARADOS EN EL REPORTAJE)
     ========================================================================== */
  function renderChart02Rates() {
    const wrap = $("chart02RatesWrap");
    const leg = $("chart02RatesLegend");
    if (!wrap) return;
    const W = 900, H = 400, pL = 68, pR = 42, pT = 26, pB = 42, pW = W - pL - pR, pH = H - pT - pB;
    const yrs = YEAR_DATA.filter(function (y) { return y.year >= 2007; });
    if (leg) {
      leg.innerHTML =
        '<span class="legend-item"><span class="legend-swatch" style="background:#c82829;"></span> Sobrecosto ponderado Premier League (%)</span>' +
        '<span class="legend-item"><span class="legend-swatch" style="background:#1b6b63;"></span> Inflación real europea HICP (%)</span>' +
        '<span class="legend-item"><span class="legend-swatch" style="background:rgba(200,40,41,0.16);"></span> Brecha especulativa neta (Misma escala 1:1)</span>';
    }
    const maxR = 75;
    const xA = function (i) { return pL + (i / (yrs.length - 1)) * pW; };
    const yA = function (v) { return pT + pH - (v / maxR) * pH; };
    const out = ['<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Comparación en escala 1:1 entre Inflación HICP y Sobrecosto Premier">'];
    [0, 15, 30, 45, 60, 75].forEach(function (gv) {
      const y = yA(gv);
      out.push(
        '<line x1="' + pL + '" y1="' + y.toFixed(1) + '" x2="' + (W - pR) + '" y2="' + y.toFixed(1) + '" stroke="#e4dfd4"/>' +
        '<text x="' + (pL - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" fill="#5c646c" font-size="11" font-family="JetBrains Mono, monospace">' + gv + '%</text>'
      );
    });
    const hPts = yrs.map(function (yr, i) { return xA(i).toFixed(1) + "," + yA(HICP[yr.year] ?? 2).toFixed(1); });
    const pPts = yrs.map(function (yr, i) { return xA(i).toFixed(1) + "," + yA(yr.weightedPct).toFixed(1); });
    const areaPoly = pPts.concat(hPts.slice().reverse()).join(" ");
    const yBce = yA(2.0);
    out.push(
      '<polygon points="' + areaPoly + '" fill="rgba(200,40,41,0.14)"/>' +
      '<line x1="' + pL + '" y1="' + yBce.toFixed(1) + '" x2="' + (W - pR) + '" y2="' + yBce.toFixed(1) + '" stroke="#111417" stroke-dasharray="5 4" stroke-width="1.2"/>' +
      '<polyline points="' + hPts.join(" ") + '" fill="none" stroke="#1b6b63" stroke-width="2.8" stroke-linejoin="round"/>' +
      '<polyline points="' + pPts.join(" ") + '" fill="none" stroke="#c82829" stroke-width="3" stroke-linejoin="round"/>'
    );
    const idx2017 = yrs.findIndex(function (y) { return y.year === 2017; });
    if (idx2017 !== -1) {
      const ax = xA(idx2017), ay = yA(yrs[idx2017].weightedPct);
      out.push('<text x="' + ax.toFixed(1) + '" y="' + (ay - 10).toFixed(1) + '" text-anchor="middle" fill="#c82829" font-size="10.5" font-weight="700" font-family="Inter, sans-serif">2017 · Macro-contrato TV: +68,1% recargo (Inflación BCE: 1,5%)</text>');
    }
    const cW = pW / yrs.length;
    yrs.forEach(function (yr, i) {
      const cx = xA(i);
      out.push(
        '<g data-tip="' + i + '" style="cursor:pointer;">' +
        '<rect x="' + (cx - cW / 2).toFixed(1) + '" y="' + pT + '" width="' + cW.toFixed(1) + '" height="' + pH + '" fill="transparent"/>' +
        '<circle cx="' + cx.toFixed(1) + '" cy="' + yA(HICP[yr.year] ?? 2).toFixed(1) + '" r="3.8" fill="#1b6b63" stroke="#ffffff" stroke-width="1.2"/>' +
        '<circle cx="' + cx.toFixed(1) + '" cy="' + yA(yr.weightedPct).toFixed(1) + '" r="4.2" fill="#c82829" stroke="#ffffff" stroke-width="1.2"/>' +
        (i % 2 === 0 || i === yrs.length - 1 ? '<text x="' + cx.toFixed(1) + '" y="' + (H - 14) + '" text-anchor="middle" fill="#5c646c" font-size="11" font-family="JetBrains Mono, monospace">' + yr.year + '</text>' : '') +
        '</g>'
      );
    });
    out.push('</svg>');
    wrap.innerHTML = out.join("");
    bindTips(wrap, yrs, function (yr) {
      const hVal = HICP[yr.year] ?? 2.0;
      const ratio = (yr.weightedPct / Math.max(0.2, hVal)).toFixed(1);
      return [
        "Año " + yr.year + " · Escala Real 1:1",
        [
          'Sobrecosto ponderado Premier: <strong class="tabular" style="color:#ff8080;">+' + fmtP(yr.weightedPct) + '</strong>',
          'Inflación real Eurozona (HICP): <strong class="tabular" style="color:#78d2c9;">' + fmtP(hVal) + '</strong> (Meta BCE: 2,0%)',
          'Multiplicador especulativo: <strong class="tabular">' + ratio + 'x</strong> veces la inflación europea',
          'Sobreprecio neto anual: <span class="tabular">+' + fmtM(yr.overpay) + '</span> (' + yr.count + ' operaciones)'
        ]
      ];
    });
  }

  function renderChart02Monthly() {
    const wrap = $("chart02MonthlyWrap");
    const leg = $("chart02MonthlyLegend");
    if (!wrap) return;
    if (leg) {
      leg.innerHTML =
        '<span class="legend-item"><span class="legend-swatch" style="background:#1b6b63;"></span> Serie mensual HICP Eurozona (258 meses, 2005–2026)</span>' +
        '<span class="legend-item"><span class="legend-swatch" style="background:#111417;"></span> Meta de estabilidad BCE (2,0%)</span>' +
        '<span class="legend-item"><span class="legend-swatch" style="background:#c82829;border-radius:50%;"></span> Hitos inflacionarios / deflacionarios</span>';
    }

    // Especificación nativa Altair / Vega-Lite 5.20.1 (equivalente a codigo_vis_01_inflacion_tapia.ipynb)
    if (typeof window.vegaEmbed === "function") {
      const hicpRows = HICP_MONTHLY.map(function (m) {
        return {
          fecha: m[0] + "-15",
          periodo: m[0],
          tasa_inflacion: m[1],
          meta: 2.0
        };
      });

      const peaksAbove = [
        { fecha: "2008-07-15", tasa_inflacion: 4.1, label: "Crisis 2008 (4,1%)" },
        { fecha: "2022-10-15", tasa_inflacion: 10.6, label: "Shock energético 2022 (10,6%)" }
      ];
      const troughsBelow = [
        { fecha: "2009-07-15", tasa_inflacion: -0.7, label: "Deflación (-0,7%)" },
        { fecha: "2015-01-15", tasa_inflacion: -0.6, label: "Deflación (-0,6%)" }
      ];
      const allMilestones = peaksAbove.concat(troughsBelow);

      const altairSpec = {
        $schema: "https://vega.github.io/schema/vega-lite/v5.20.1.json",
        width: "container",
        height: 360,
        background: "#ffffff",
        padding: { left: 6, right: 16, top: 14, bottom: 6 },
        config: {
          view: { stroke: null },
          axis: {
            labelFont: "JetBrains Mono, monospace",
            labelFontSize: 11,
            labelColor: "#5c646c",
            titleFont: "Inter, sans-serif",
            titleFontSize: 11,
            titleFontWeight: 700,
            titleColor: "#5c646c",
            domain: false,
            tickColor: "#c9c3b6"
          }
        },
        data: { values: hicpRows },
        layer: [
          {
            mark: { type: "area", color: "#1b6b63", opacity: 0.14, interpolate: "monotone" },
            encoding: {
              x: { field: "fecha", type: "temporal" },
              y: { field: "tasa_inflacion", type: "quantitative", scale: { domain: [-1.4, 11.6] } },
              y2: { datum: 0 }
            }
          },
          {
            mark: { type: "rule", color: "#b8b2a6", strokeWidth: 1 },
            encoding: { y: { datum: 0 } }
          },
          {
            mark: { type: "rule", color: "#111417", strokeDash: [6, 4], strokeWidth: 1.5 },
            encoding: { y: { datum: 2.0 } }
          },
          {
            data: { values: [{ fecha: "2005-05-15", y: 2.0, label: "META HISTÓRICA BCE: 2,0% (PROMEDIO 2005–2026: 2,14%)" }] },
            mark: {
              type: "text",
              align: "left",
              baseline: "bottom",
              dx: 4,
              dy: -6,
              font: "Inter, sans-serif",
              fontSize: 10.5,
              fontWeight: 700,
              color: "#111417"
            },
            encoding: {
              x: { field: "fecha", type: "temporal" },
              y: { field: "y", type: "quantitative" },
              text: { field: "label", type: "nominal" }
            }
          },
          {
            mark: { type: "line", color: "#1b6b63", strokeWidth: 2.3, interpolate: "monotone" },
            encoding: {
              x: {
                field: "fecha",
                type: "temporal",
                title: null,
                axis: { grid: false, format: "%Y", tickCount: 10 }
              },
              y: {
                field: "tasa_inflacion",
                type: "quantitative",
                title: "Inflación interanual Eurozona (HICP %)",
                scale: { domain: [-1.4, 11.6] },
                axis: {
                  gridColor: "#e4dfd4",
                  values: [-1, 0, 2, 4, 6, 8, 10],
                  labelExpr: "datum.value + '%'"
                }
              }
            }
          },
          {
            data: { values: allMilestones },
            mark: { type: "point", filled: true, size: 64, color: "#c82829", stroke: "#ffffff", strokeWidth: 1.5 },
            encoding: {
              x: { field: "fecha", type: "temporal" },
              y: { field: "tasa_inflacion", type: "quantitative" }
            }
          },
          {
            data: { values: peaksAbove },
            mark: {
              type: "text",
              align: "center",
              baseline: "bottom",
              dy: -9,
              dx: -10,
              font: "Inter, sans-serif",
              fontSize: 10.5,
              fontWeight: 700,
              color: "#c82829"
            },
            encoding: {
              x: { field: "fecha", type: "temporal" },
              y: { field: "tasa_inflacion", type: "quantitative" },
              text: { field: "label", type: "nominal" }
            }
          },
          {
            data: { values: troughsBelow },
            mark: {
              type: "text",
              align: "left",
              baseline: "top",
              dy: 7,
              dx: 4,
              font: "Inter, sans-serif",
              fontSize: 10.5,
              fontWeight: 700,
              color: "#c82829"
            },
            encoding: {
              x: { field: "fecha", type: "temporal" },
              y: { field: "tasa_inflacion", type: "quantitative" },
              text: { field: "label", type: "nominal" }
            }
          },
          {
            mark: { type: "point", filled: true, size: 80, color: "#1b6b63", stroke: "#ffffff", strokeWidth: 2 },
            encoding: {
              x: { field: "fecha", type: "temporal" },
              y: { field: "tasa_inflacion", type: "quantitative" },
              opacity: {
                condition: { param: "hover_hicp", empty: false, value: 1 },
                value: 0
              }
            }
          },
          {
            mark: { type: "rule", color: "#111417", strokeDash: [3, 3], strokeWidth: 1.2 },
            params: [
              {
                name: "hover_hicp",
                select: {
                  type: "point",
                  fields: ["fecha"],
                  nearest: true,
                  on: "pointerover",
                  clear: "pointerout"
                }
              }
            ],
            encoding: {
              x: { field: "fecha", type: "temporal" },
              opacity: {
                condition: { param: "hover_hicp", empty: false, value: 0.5 },
                value: 0
              },
              tooltip: [
                { field: "periodo", type: "nominal", title: "Mes (Eurozona)" },
                { field: "tasa_inflacion", type: "quantitative", title: "Inflación HICP (%)", format: ".1f" },
                { field: "meta", type: "quantitative", title: "Meta BCE (%)", format: ".1f" }
              ]
            }
          }
        ]
      };

      window.vegaEmbed("#chart02MonthlyWrap", altairSpec, {
        mode: "vega-lite",
        renderer: "svg",
        actions: false
      }).catch(function () {
        renderChart02MonthlyFallback(wrap);
      });
      return;
    }

    renderChart02MonthlyFallback(wrap);
  }

  function renderChart02MonthlyFallback(wrap) {
    const W = 900, H = 390, pL = 68, pR = 42, pT = 26, pB = 42, pW = W - pL - pR, pH = H - pT - pB;
    const minV = -1, maxV = 11.5, span = maxV - minV;
    const xM = function (i) { return pL + (i / (HICP_MONTHLY.length - 1)) * pW; };
    const yM = function (v) { return pT + pH - ((v - minV) / span) * pH; };
    const out = ['<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Serie mensual completa de 258 meses de inflación HICP en la Eurozona">'];
    [-1, 0, 2, 4, 6, 8, 10].forEach(function (gv) {
      const y = yM(gv);
      out.push(
        '<line x1="' + pL + '" y1="' + y.toFixed(1) + '" x2="' + (W - pR) + '" y2="' + y.toFixed(1) + '" stroke="' + (gv === 0 ? '#b8b2a6' : '#e4dfd4') + '"/>' +
        '<text x="' + (pL - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" fill="#5c646c" font-size="11" font-family="JetBrains Mono, monospace">' + gv + '%</text>'
      );
    });
    const yZero = yM(0), yBce = yM(2.0);
    const pts = HICP_MONTHLY.map(function (m, i) { return xM(i).toFixed(1) + "," + yM(m[1]).toFixed(1); }).join(" ");
    out.push(
      '<polygon points="' + pL + ',' + yZero.toFixed(1) + ' ' + pts + ' ' + (pL + pW) + ',' + yZero.toFixed(1) + '" fill="rgba(27,107,99,0.14)"/>' +
      '<polyline points="' + pts + '" fill="none" stroke="#1b6b63" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<line x1="' + pL + '" y1="' + yBce.toFixed(1) + '" x2="' + (W - pR) + '" y2="' + yBce.toFixed(1) + '" stroke="#111417" stroke-dasharray="6 4" stroke-width="1.5"/>' +
      '<text x="' + (pL + 10) + '" y="' + (yBce - 7).toFixed(1) + '" fill="#111417" font-size="10.5" font-weight="700" font-family="Inter, sans-serif">META HISTÓRICA BCE: 2,0% (PROMEDIO 2005–2026: 2,14%)</text>'
    );
    [
      { key: "2008-07", lbl: "Crisis 2008 (4,1%)", dx: 0, dy: -11 },
      { key: "2009-07", lbl: "Deflación (-0,7%)", dx: 44, dy: 14 },
      { key: "2015-01", lbl: "Deflación (-0,6%)", dx: 0, dy: 14 },
      { key: "2022-10", lbl: "Shock energético 2022 (10,6%)", dx: -24, dy: -10 }
    ].forEach(function (ev) {
      const idx = HICP_MONTHLY.findIndex(function (m) { return m[0] === ev.key; });
      if (idx !== -1) {
        const ex = xM(idx), ey = yM(HICP_MONTHLY[idx][1]);
        out.push(
          '<circle cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" r="4.5" fill="#c82829" stroke="#ffffff" stroke-width="1.5"/>' +
          '<text x="' + (ex + ev.dx).toFixed(1) + '" y="' + (ey + ev.dy).toFixed(1) + '" text-anchor="middle" fill="#c82829" font-size="10.5" font-weight="700" font-family="Inter, sans-serif">' + ev.lbl + '</text>'
        );
      }
    });
    const mW = pW / HICP_MONTHLY.length;
    HICP_MONTHLY.forEach(function (m, i) {
      const cx = xM(i);
      if (m[0].endsWith("-01") && (Number(m[0].slice(0, 4)) % 2 === 1 || m[0] === "2026-01")) {
        out.push('<text x="' + cx.toFixed(1) + '" y="' + (H - 14) + '" text-anchor="middle" fill="#5c646c" font-size="11" font-family="JetBrains Mono, monospace">' + m[0].slice(0, 4) + '</text>');
      }
      out.push('<rect data-tip="' + i + '" x="' + (cx - mW / 2).toFixed(1) + '" y="' + pT + '" width="' + Math.max(3, mW).toFixed(1) + '" height="' + pH + '" fill="transparent" style="cursor:pointer;"/>');
    });
    out.push('</svg>');
    wrap.innerHTML = out.join("");
    bindTips(wrap, HICP_MONTHLY, function (m) {
      return [
        "Inflación Eurozona · " + m[0],
        [
          'Índice HICP interanual: <strong class="tabular" style="color:#78d2c9;">' + fmtP(m[1]) + '</strong>',
          'Referencia BCE (meta de estabilidad): <strong class="tabular">2,0%</strong>',
          'Promedio 2005–2026: <span class="tabular">2,14%</span> (258 observaciones)'
        ]
      ];
    });
  }

  function renderChart02Euros() {
    const wrap = $("chart02EurosWrap");
    const leg = $("chart02EurosLegend");
    if (!wrap) return;
    const W = 900, H = 390, pL = 68, pR = 42, pT = 26, pB = 42, pW = W - pL - pR, pH = H - pT - pB;
    const yrs = YEAR_DATA.filter(function (y) { return y.year >= 2007; });
    if (leg) {
      leg.innerHTML =
        '<span class="legend-item"><span class="legend-swatch" style="background:#1b6b63;"></span> Tasación técnica real (€M)</span>' +
        '<span class="legend-item"><span class="legend-swatch" style="background:#c82829;"></span> Sobreprecio neto pagado (€M)</span>';
    }
    const mP = 3200;
    const bw = Math.max(12, (pW / yrs.length) * 0.66);
    const out = ['<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Volumen anual en millones de euros">'];
    for (let g = 0; g <= 4; g++) {
      const v = (mP / 4) * g;
      const y = pT + pH - (v / mP) * pH;
      out.push(
        '<line x1="' + pL + '" y1="' + y.toFixed(1) + '" x2="' + (W - pR) + '" y2="' + y.toFixed(1) + '" stroke="#e4dfd4"/>' +
        '<text x="' + (pL - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" fill="#5c646c" font-size="11" font-family="JetBrains Mono, monospace">€' + Math.round(v) + 'M</text>'
      );
    }
    yrs.forEach(function (yr, i) {
      const x = pL + (i + 0.5) * (pW / yrs.length) - bw / 2;
      const eH = (yr.est / mP) * pH;
      const oH = (Math.max(0, yr.overpay) / mP) * pH;
      const yE = pT + pH - eH;
      out.push(
        '<g data-tip="' + i + '" style="cursor:pointer;">' +
        '<rect x="' + (x - 4).toFixed(1) + '" y="' + pT + '" width="' + (bw + 8).toFixed(1) + '" height="' + pH + '" fill="transparent"/>' +
        '<rect x="' + x.toFixed(1) + '" y="' + yE.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + eH.toFixed(1) + '" fill="#1b6b63"/>' +
        '<rect x="' + x.toFixed(1) + '" y="' + (yE - oH).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + oH.toFixed(1) + '" fill="#c82829"/>' +
        (i % 2 === 0 ? '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (H - 14) + '" text-anchor="middle" fill="#5c646c" font-size="11" font-family="JetBrains Mono, monospace">' + yr.year + '</text>' : '') +
        '</g>'
      );
    });
    out.push('</svg>');
    wrap.innerHTML = out.join("");
    bindTips(wrap, yrs, function (yr) {
      return [
        "Año " + yr.year,
        [
          'Tasación técnica estimada: <strong class="tabular" style="color:#78d2c9;">' + fmtM(yr.est) + '</strong>',
          'Sobreprecio neto pagado: <strong class="tabular" style="color:#ff8080;">+' + fmtM(yr.overpay) + '</strong>',
          'Total desembolsado: <span class="tabular">' + fmtM(yr.paid) + '</span> (' + yr.count + ' operaciones)'
        ]
      ];
    });
  }

  renderChart02Rates();
  renderChart02Monthly();
  renderChart02Euros();

  /* ==========================================================================
     4. CAPÍTULO 03 — VALERIA TRUJILLO (4 GRÁFICOS SEPARADOS + TOTTENHAM INCLUIDO)
     ========================================================================== */
  const VAL_CLUB_ORDER = [
    "Chelsea", "Arsenal", "Liverpool", "Man City", "Man Utd", "Tottenham",
    "Aston Villa", "Newcastle", "West Ham", "Everton", "Crystal Palace",
    "Fulham", "Leicester", "Wolves", "Southampton", "West Brom",
    "Stoke City", "Sunderland", "Middlesbrough", "Bolton", "Blackburn"
  ];
  const VAL_SERIES_LIST = VAL_CLUB_ORDER.map(function (name, idx) {
    const arr = VAL_SERIES[name] || [];
    return {
      club: name,
      col: COLS[idx % COLS.length],
      idx: idx,
      series: arr.map(function (p) { return { y: p[0], val: p[1] }; })
    };
  });

  let activeValClubs = new Set(["Chelsea", "Arsenal", "Liverpool", "Man City", "Man Utd", "Tottenham", "Everton"]);
  let activeOverClubs = new Set(["Chelsea", "Man Utd", "Man City", "Newcastle", "Liverpool", "Everton", "Arsenal"]);
  let activePaidClubs = new Set(["Chelsea", "Man City", "Man Utd", "Liverpool", "Arsenal", "Newcastle", "Everton"]);

  function renderValToggles() {
    const box = $("c3ValToggles");
    if (!box) return;
    box.innerHTML = VAL_SERIES_LIST.map(function (it) {
      return '<button type="button" class="club-filter-btn ' + (activeValClubs.has(it.club) ? "active" : "") + '" data-val-club="' + it.club + '">' +
        '<span style="display:inline-block;width:9px;height:9px;border-radius:2px;background:' + it.col + ';margin-right:6px;"></span>' +
        it.club + '</button>';
    }).join("");
    box.querySelectorAll("[data-val-club]").forEach(function (b) {
      b.addEventListener("click", function () {
        const n = b.getAttribute("data-val-club");
        if (activeValClubs.has(n)) {
          if (activeValClubs.size > 1) activeValClubs.delete(n);
        } else {
          activeValClubs.add(n);
        }
        renderValToggles();
        renderChart03Val();
        renderChart03Slope();
      });
    });
  }

  function renderChart03Val() {
    const wrap = $("chart03ValWrap");
    if (!wrap) return;
    const vis = VAL_SERIES_LIST.filter(function (it) { return activeValClubs.has(it.club); });
    const maxYearIdx = 21; // 2005..2025
    let max = 100;
    vis.forEach(function (it) {
      it.series.forEach(function (p) { if (p.val !== null && p.val > max) max = p.val; });
    });
    const su = max > 1200 ? 500 : max > 400 ? 200 : 100;
    const nMax = Math.ceil(max / su) * su;
    const W = 900, H = 410, pL = 74, pR = 32, pT = 24, pB = 42, pW = W - pL - pR, pH = H - pT - pB;
    const xA = function (i) { return pL + (i / (maxYearIdx - 1)) * pW; };
    const yA = function (v) { return pT + pH - (v / nMax) * pH; };
    const out = ['<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Evolución del valor neto de los clubes (2005–2025)">'];
    for (let g = 0; g <= 5; g++) {
      const v = (nMax / 5) * g, y = yA(v);
      out.push(
        '<line x1="' + pL + '" y1="' + y.toFixed(1) + '" x2="' + (W - pR) + '" y2="' + y.toFixed(1) + '" stroke="#e4dfd4"/>' +
        '<text x="' + (pL - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" fill="#5c646c" font-size="11" font-family="JetBrains Mono, monospace">€' + Math.round(v) + 'M</text>'
      );
    }
    const x2016 = xA(11);
    out.push(
      '<line x1="' + x2016.toFixed(1) + '" y1="' + pT + '" x2="' + x2016.toFixed(1) + '" y2="' + (H - pB) + '" stroke="#c47f17" stroke-dasharray="5 4" stroke-width="1.5"/>' +
      '<text x="' + (x2016 + 6).toFixed(1) + '" y="' + (pT + 12) + '" fill="#c47f17" font-size="10.5" font-weight="700" font-family="Inter, sans-serif">2016 · Macro-contrato TV (£5.140M)</text>'
    );
    vis.forEach(function (it) {
      const validPts = [];
      it.series.forEach(function (p, i) {
        if (p.val !== null && p.val !== undefined) validPts.push(xA(i).toFixed(1) + "," + yA(p.val).toFixed(1));
      });
      if (validPts.length > 1) {
        out.push('<polyline points="' + validPts.join(" ") + '" fill="none" stroke="' + it.col + '" stroke-width="' + (it.idx < 6 ? 2.6 : 1.9) + '" stroke-linejoin="round"/>');
      }
    });
    const cW = pW / maxYearIdx;
    const yrsIdx = [];
    for (let yi = 0; yi < maxYearIdx; yi++) {
      yrsIdx.push(yi);
      const cx = xA(yi);
      out.push(
        '<g data-tip="' + yi + '" style="cursor:pointer;">' +
        '<rect x="' + (cx - cW / 2).toFixed(1) + '" y="' + pT + '" width="' + cW.toFixed(1) + '" height="' + pH + '" fill="transparent"/>' +
        (yi % 2 === 0 || yi === maxYearIdx - 1 ? '<text x="' + cx.toFixed(1) + '" y="' + (H - 14) + '" text-anchor="middle" fill="#5c646c" font-size="11" font-family="JetBrains Mono, monospace">' + (2005 + yi) + '</text>' : '') +
        vis.map(function (it) {
          const p = it.series[yi];
          if (!p || p.val === null || p.val === undefined) return '';
          return '<circle cx="' + cx.toFixed(1) + '" cy="' + yA(p.val).toFixed(1) + '" r="3" fill="' + it.col + '"/>';
        }).join("") +
        '</g>'
      );
    }
    out.push('</svg>');
    wrap.innerHTML = out.join("");
    bindTips(wrap, yrsIdx, function (yi) {
      const avail = vis.filter(function (it) { return it.series[yi] && it.series[yi].val !== null; });
      const top = avail.sort(function (a, b) { return b.series[yi].val - a.series[yi].val; }).slice(0, 9);
      return [
        "Valoración Patrimonial · " + (2005 + yi),
        top.map(function (it) {
          return '<span style="color:' + it.col + ';font-weight:700;">■</span> ' + it.club + ': <strong class="tabular">' + fmtM(it.series[yi].val) + '</strong>';
        })
      ];
    });
  }

  function renderChart03Slope() {
    const wrap = $("chart03SlopeWrap");
    if (!wrap) return;
    const vis = VAL_SERIES_LIST.filter(function (it) { return activeValClubs.has(it.club); });
    const items = [];
    vis.forEach(function (it) {
      const pts = it.series.filter(function (p) { return p.val !== null; });
      if (pts.length >= 2) {
        const first = pts[0], last = pts[pts.length - 1];
        const pct = ((last.val - first.val) / Math.max(1, first.val)) * 100;
        items.push({ club: it.club, col: it.col, y0: first.y, v0: first.val, y1: last.y, v1: last.val, pct: pct });
      }
    });
    items.sort(function (a, b) { return b.v1 - a.v1; });
    const W = 900, baseH = Math.max(430, 80 + items.length * 24), pL = 220, pR = 260, pT = 38, pB = 34, pH = baseH - pT - pB;
    const maxV = Math.max(1000, (items[0] ? items[0].v1 : 3200) * 1.06);
    const yS = function (v) { return pT + pH - (v / maxV) * pH; };
    const x0 = pL, x1 = W - pR;

    // Anti-collision label y-positions on left & right axes + dynamic SVG height to avoid clipping
    const rPos = items.map(function (it) { return yS(it.v1); });
    for (let i = 1; i < rPos.length; i++) {
      if (rPos[i] < rPos[i - 1] + 18) rPos[i] = rPos[i - 1] + 18;
    }
    const lSorted = items.map(function (it, i) { return { i: i, y: yS(it.v0) }; }).sort(function (a, b) { return a.y - b.y; });
    for (let i = 1; i < lSorted.length; i++) {
      if (lSorted[i].y < lSorted[i - 1].y + 18) lSorted[i].y = lSorted[i - 1].y + 18;
    }
    const lPos = {};
    let maxLblY = baseH - pB;
    lSorted.forEach(function (o) {
      lPos[o.i] = o.y;
      if (o.y > maxLblY) maxLblY = o.y;
    });
    rPos.forEach(function (ry) { if (ry > maxLblY) maxLblY = ry; });
    const H = Math.max(baseH, Math.ceil(maxLblY + 28));

    const out = ['<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Gráfico de pendiente 2005 vs 2025: Salto patrimonial por club">'];
    out.push(
      '<line x1="' + x0 + '" y1="' + pT + '" x2="' + x0 + '" y2="' + (baseH - pB) + '" stroke="#b8b2a6" stroke-width="1.5"/>' +
      '<line x1="' + x1 + '" y1="' + pT + '" x2="' + x1 + '" y2="' + (baseH - pB) + '" stroke="#b8b2a6" stroke-width="1.5"/>' +
      '<text x="' + x0 + '" y="' + (pT - 14) + '" text-anchor="middle" fill="#1b6b63" font-size="11" font-weight="700" font-family="Inter, sans-serif">INICIO SERIE (2005)</text>' +
      '<text x="' + x1 + '" y="' + (pT - 14) + '" text-anchor="middle" fill="#c82829" font-size="11" font-weight="700" font-family="Inter, sans-serif">CIERRE SERIE (2025)</text>'
    );
    items.forEach(function (it, i) {
      const py0 = yS(it.v0), py1 = yS(it.v1);
      const ly = lPos[i], ry = rPos[i];
      out.push(
        '<g data-tip="' + i + '" style="cursor:pointer;">' +
        '<line x1="' + x0 + '" y1="' + py0.toFixed(1) + '" x2="' + x1 + '" y2="' + py1.toFixed(1) + '" stroke="' + it.col + '" stroke-width="2.6"/>' +
        (Math.abs(ly - py0) > 4 ? '<line x1="' + (x0 - 4) + '" y1="' + py0.toFixed(1) + '" x2="' + (x0 - 10) + '" y2="' + ly.toFixed(1) + '" stroke="' + it.col + '" stroke-opacity="0.45" stroke-width="1"/>' : '') +
        (Math.abs(ry - py1) > 4 ? '<line x1="' + (x1 + 4) + '" y1="' + py1.toFixed(1) + '" x2="' + (x1 + 10) + '" y2="' + ry.toFixed(1) + '" stroke="' + it.col + '" stroke-opacity="0.45" stroke-width="1"/>' : '') +
        '<circle cx="' + x0 + '" cy="' + py0.toFixed(1) + '" r="4.5" fill="' + it.col + '"/>' +
        '<circle cx="' + x1 + '" cy="' + py1.toFixed(1) + '" r="5" fill="' + it.col + '" stroke="#ffffff" stroke-width="1.2"/>' +
        '<text x="' + (x0 - 13) + '" y="' + (ly + 4).toFixed(1) + '" text-anchor="end" fill="#5c646c" font-size="11" font-weight="600" font-family="JetBrains Mono, monospace">' + it.club + ' · ' + fmtM(it.v0) + '</text>' +
        '<text x="' + (x1 + 13) + '" y="' + (ry + 4).toFixed(1) + '" fill="#111417" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">' + it.club + ': ' + fmtM(it.v1) + ' (' + (it.pct >= 0 ? '+' : '') + Math.round(it.pct) + '%)</text>' +
        '</g>'
      );
    });
    out.push('</svg>');
    wrap.innerHTML = out.join("");
    bindTips(wrap, items, function (it) {
      return [
        it.club + " · Salto Patrimonial",
        [
          'Valoración inicial (' + it.y0 + '): <strong class="tabular" style="color:#78d2c9;">' + fmtM(it.v0) + '</strong>',
          'Valoración reciente (' + it.y1 + '): <strong class="tabular" style="color:#ff8080;">' + fmtM(it.v1) + '</strong>',
          'Variación patrimonial neta: <strong class="tabular">' + (it.pct >= 0 ? '+' : '') + fmtP(it.pct) + '</strong>'
        ]
      ];
    });
  }

  document.querySelectorAll("[data-c3val-preset]").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll("[data-c3val-preset]").forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      const pr = b.getAttribute("data-c3val-preset");
      activeValClubs = pr === "all"
        ? new Set(VAL_CLUB_ORDER)
        : pr === "mid"
          ? new Set(["Everton", "West Ham", "Newcastle", "Aston Villa", "Fulham", "Crystal Palace", "Leicester"])
          : new Set(["Chelsea", "Arsenal", "Liverpool", "Man City", "Man Utd", "Tottenham", "Everton"]);
      renderValToggles();
      renderChart03Val();
      renderChart03Slope();
    });
  });

  function renderTransferLineChart(metricKey, wrapId, togglesId, activeSet, redrawFn) {
    const togglesBox = $(togglesId);
    if (togglesBox) {
      togglesBox.innerHTML = CLUB_DATA.map(function (c, i) {
        return '<button type="button" class="club-filter-btn ' + (activeSet.has(c.club) ? "active" : "") + '" data-tclub="' + c.club + '">' +
          '<span style="display:inline-block;width:9px;height:9px;border-radius:2px;background:' + COLS[i % COLS.length] + ';margin-right:6px;"></span>' +
          c.club + '</button>';
      }).join("");
      togglesBox.querySelectorAll("[data-tclub]").forEach(function (b) {
        b.addEventListener("click", function () {
          const n = b.getAttribute("data-tclub");
          if (activeSet.has(n)) {
            if (activeSet.size > 1) activeSet.delete(n);
          } else {
            activeSet.add(n);
          }
          redrawFn();
        });
      });
    }

    const wrap = $(wrapId);
    if (!wrap) return;
    const vis = CLUB_SERIES.map(function (cs, idx) {
      return { cs: cs, col: COLS[idx % COLS.length], idx: idx };
    }).filter(function (x) { return activeSet.has(x.cs.club); });

    const maxYearIdx = 22;
    let max = 50, min = 0;
    vis.forEach(function (it) {
      it.cs.series.slice(0, maxYearIdx).forEach(function (p) {
        const val = p[metricKey];
        if (val !== null && val !== undefined) {
          if (val > max) max = val;
          if (val < min) min = val;
        }
      });
    });
    const su = max > 1200 ? 500 : max > 400 ? 200 : 100;
    const nMax = Math.ceil(max / su) * su;
    const nMin = min < 0 ? Math.floor(min / 50) * 50 : 0;
    const span = Math.max(1, nMax - nMin);
    const W = 900, H = 400, pL = 74, pR = 32, pT = 24, pB = 42, pW = W - pL - pR, pH = H - pT - pB;
    const xA = function (i) { return pL + (i / (maxYearIdx - 1)) * pW; };
    const yA = function (v) { return pT + pH - ((v - nMin) / span) * pH; };

    const out = ['<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Curva acumulada por club">'];
    for (let g = 0; g <= 5; g++) {
      const v = nMin + (span / 5) * g, y = yA(v);
      out.push(
        '<line x1="' + pL + '" y1="' + y.toFixed(1) + '" x2="' + (W - pR) + '" y2="' + y.toFixed(1) + '" stroke="#e4dfd4"/>' +
        '<text x="' + (pL - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" fill="#5c646c" font-size="11" font-family="JetBrains Mono, monospace">€' + Math.round(v) + 'M</text>'
      );
    }
    const x2016 = xA(11);
    out.push(
      '<line x1="' + x2016.toFixed(1) + '" y1="' + pT + '" x2="' + x2016.toFixed(1) + '" y2="' + (H - pB) + '" stroke="#c47f17" stroke-dasharray="5 4" stroke-width="1.5"/>' +
      '<text x="' + (x2016 + 6).toFixed(1) + '" y="' + (pT + 12) + '" fill="#c47f17" font-size="10.5" font-weight="700" font-family="Inter, sans-serif">2016 · Macro-contrato TV (£5.140M)</text>'
    );
    vis.forEach(function (it) {
      const pts = it.cs.series.slice(0, maxYearIdx).map(function (p, i) {
        return xA(i).toFixed(1) + "," + yA(p[metricKey]).toFixed(1);
      });
      out.push('<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + it.col + '" stroke-width="' + (it.idx < 5 ? 2.6 : 1.9) + '" stroke-linejoin="round"/>');
    });
    const cW = pW / maxYearIdx;
    const yrsIdx = [];
    for (let yi = 0; yi < maxYearIdx; yi++) {
      yrsIdx.push(yi);
      const cx = xA(yi);
      out.push(
        '<g data-tip="' + yi + '" style="cursor:pointer;">' +
        '<rect x="' + (cx - cW / 2).toFixed(1) + '" y="' + pT + '" width="' + cW.toFixed(1) + '" height="' + pH + '" fill="transparent"/>' +
        (yi % 2 === 0 || yi === maxYearIdx - 1 ? '<text x="' + cx.toFixed(1) + '" y="' + (H - 14) + '" text-anchor="middle" fill="#5c646c" font-size="11" font-family="JetBrains Mono, monospace">' + (2005 + yi) + '</text>' : '') +
        vis.map(function (it) {
          return '<circle cx="' + cx.toFixed(1) + '" cy="' + yA(it.cs.series[yi][metricKey]).toFixed(1) + '" r="3" fill="' + it.col + '"/>';
        }).join("") +
        '</g>'
      );
    }
    out.push('</svg>');
    wrap.innerHTML = out.join("");
    const mL = metricKey === "cumPaid" ? "Gasto acumulado en fichajes" : "Sobreprecio acumulado en fichajes";
    bindTips(wrap, yrsIdx, function (yi) {
      const top = vis.slice().sort(function (a, b) { return b.cs.series[yi][metricKey] - a.cs.series[yi][metricKey]; }).slice(0, 8);
      return [
        mL + " · " + (2005 + yi),
        top.map(function (it) {
          return '<span style="color:' + it.col + ';font-weight:700;">■</span> ' + it.cs.club + ': <strong class="tabular">' + fmtM(it.cs.series[yi][metricKey]) + '</strong>';
        })
      ];
    });
  }

  function redrawOver() { renderTransferLineChart("cumOver", "chart03OverWrap", "c3OverToggles", activeOverClubs, redrawOver); }
  function redrawPaid() { renderTransferLineChart("cumPaid", "chart03PaidWrap", "c3PaidToggles", activePaidClubs, redrawPaid); }

  document.querySelectorAll("[data-c3over-preset]").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll("[data-c3over-preset]").forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      const pr = b.getAttribute("data-c3over-preset");
      activeOverClubs = pr === "all"
        ? new Set(CLUB_DATA.map(function (c) { return c.club; }))
        : pr === "mid"
          ? new Set(["Southampton", "West Ham", "Everton", "Aston Villa", "Wolves", "Leicester", "Crystal Palace"])
          : new Set(["Chelsea", "Man Utd", "Man City", "Newcastle", "Liverpool", "Everton", "Arsenal"]);
      redrawOver();
    });
  });

  document.querySelectorAll("[data-c3paid-preset]").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll("[data-c3paid-preset]").forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      const pr = b.getAttribute("data-c3paid-preset");
      activePaidClubs = pr === "all"
        ? new Set(CLUB_DATA.map(function (c) { return c.club; }))
        : pr === "mid"
          ? new Set(["Southampton", "West Ham", "Everton", "Aston Villa", "Wolves", "Leicester", "Crystal Palace"])
          : new Set(["Chelsea", "Man City", "Man Utd", "Liverpool", "Arsenal", "Newcastle", "Everton"]);
      redrawPaid();
    });
  });

  renderValToggles();
  renderChart03Val();
  renderChart03Slope();
  redrawOver();
  redrawPaid();

  /* ==========================================================================
     5. NUEVA HERRAMIENTA INTERACTIVA: TASADOR LIGA CHILENA -> PREMIER LEAGUE
     ========================================================================== */
  const clSelect = $("chilePlayerSelect");
  const plBuyerSel = $("premierBuyerSelect");
  const clCustomWrap = $("chileCustomWrap");
  const clSelectWrap = $("chileSelectWrap");
  const clCustomName = $("chileCustomName");
  const clCustomVal = $("chileCustomVal");
  let clFilterMode = "Todos";

  if (clSelect && plBuyerSel) {
    CLUB_DATA.forEach(function (c) {
      const opt = document.createElement("option");
      opt.value = c.club;
      opt.textContent = c.club + " (Sobrecosto pond. +" + fmtP(c.weightedPct) + " · Recargo prom. +" + fmtP(c.avgDef) + ")";
      plBuyerSel.appendChild(opt);
    });

    function populateChilePlayers() {
      const list = CHILE_PLAYERS.filter(function (p) {
        if (clFilterMode === "Todos") return true;
        return p.group === clFilterMode;
      });
      clSelect.innerHTML = list.map(function (p) {
        const tag = p.isPeak ? "★ " : "";
        return '<option value="' + p.id + '">' + tag + p.name + ' (' + p.club + ') — ' + fmtM(p.tm) + '</option>';
      }).join("");
    }

    function pickBestPrecedent(tmVal, buyerClub) {
      const sameClub = SA_PRECEDENTS.find(function (pr) { return pr.buyer === buyerClub; });
      if (sameClub && Math.abs(sameClub.est - tmVal) <= 15) return sameClub;
      return SA_PRECEDENTS.slice().sort(function (a, b) {
        return Math.abs(a.est - tmVal) - Math.abs(b.est - tmVal);
      })[0];
    }

    function updateChileScouter() {
      const isCustom = clFilterMode === "Custom";
      let playerName, playerClub, playerPos, playerAge, tmVal, isPeak = false, peakNote = "";

      if (isCustom) {
        playerName = (clCustomName && clCustomName.value.trim()) ? clCustomName.value.trim() : "Jugador Liga Chilena";
        playerClub = "Campeonato Nacional (Transfermarkt)";
        playerPos = "Consulta personalizada";
        playerAge = "";
        tmVal = Math.max(0.1, Number(clCustomVal ? clCustomVal.value : 2.5) || 2.5);
      } else {
        const p = CHILE_PLAYERS.find(function (x) { return x.id === clSelect.value; }) || CHILE_PLAYERS[0];
        playerName = p.name;
        playerClub = p.club;
        playerPos = p.pos;
        playerAge = p.isPeak ? (p.age + " años en su peak") : (p.age + " años");
        tmVal = p.tm;
        isPeak = Boolean(p.isPeak);
        peakNote = p.peakNote || "";
      }

      if ($("chilePeakAlert")) {
        $("chilePeakAlert").classList.toggle("visible", isPeak || clFilterMode === "Generación Dorada");
      }

      const club = CLUB_DATA.find(function (c) { return c.club === plBuyerSel.value; }) || CLUB_DATA[0];
      const bcePrice = tmVal * 1.0214;
      const weightedPrice = tmVal * (1 + club.weightedPct / 100);
      const weightedOver = weightedPrice - tmVal;
      const avgDealPrice = tmVal * (1 + club.avgDef / 100);
      const avgDealOver = avgDealPrice - tmVal;

      if ($("chilePlayerSummary")) {
        $("chilePlayerSummary").classList.toggle("is-peak", isPeak);
        $("chilePlayerSummary").innerHTML =
          '<div>' +
            '<div style="font-family:var(--font-serif);font-size:17px;font-weight:700;color:#ffffff;">' + (isPeak ? '★ ' : '') + playerName + '</div>' +
            '<div style="font-family:var(--font-sans);font-size:12px;color:#a8b2ba;">' + playerClub + ' · ' + playerPos + (playerAge ? ' · ' + playerAge : '') + '</div>' +
            (isPeak ? '<div style="font-family:var(--font-sans);font-size:11px;font-weight:700;color:#f4d27a;margin-top:3px;">' + peakNote + ' (no valor actual)</div>' : '') +
          '</div>' +
          '<div style="text-align:right;">' +
            '<div style="font-family:var(--font-sans);font-size:10px;text-transform:uppercase;color:' + (isPeak ? '#f4d27a' : '#a8b2ba') + ';">' + (isPeak ? 'Peak Histórico TM' : 'Tasación Transfermarkt') + '</div>' +
            '<div class="tabular" style="font-size:18px;font-weight:700;color:' + (isPeak ? '#f4d27a' : '#78d2c9') + ';">' + fmtM(tmVal) + '</div>' +
          '</div>';
      }

      if ($("clTmLabel")) {
        $("clTmLabel").textContent = isPeak ? "Peak Histórico Transfermarkt" : "Valor Real Transfermarkt";
      }
      $("clTmVal").textContent = fmtM(tmVal);
      $("clTmVal").style.color = isPeak ? "#f4d27a" : "#78d2c9";
      $("clBceSub").textContent = "Con inflación BCE (+2,14%): " + fmtM(bcePrice);
      $("clWeightedVal").textContent = fmtM(weightedPrice);
      $("clWeightedSub").textContent = "+" + fmtM(weightedOver) + " (+" + fmtP(club.weightedPct) + ")";
      $("clAvgDealVal").textContent = fmtM(avgDealPrice);
      $("clAvgDealSub").textContent = "+" + fmtM(avgDealOver) + " (+" + fmtP(club.avgDef) + ")";

      const maxBar = Math.max(avgDealPrice, weightedPrice, tmVal * 1.4, 1);
      const pctTm = Math.max(6, Math.round((tmVal / maxBar) * 100));
      const pctBce = Math.max(7, Math.round((bcePrice / maxBar) * 100));
      const pctW = Math.max(10, Math.round((weightedPrice / maxBar) * 100));
      const pctA = Math.max(12, Math.round((avgDealPrice / maxBar) * 100));

      if ($("chileBarViz")) {
        const tmBarLabel = isPeak ? "Mejor valor histórico en Transfermarkt (Peak Generación Dorada)" : "Tasación actual en Transfermarkt (Chile)";
        $("chileBarViz").innerHTML =
          '<div style="font-family:var(--font-sans);font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#a8b2ba;margin-bottom:10px;">Comparación visual del traspaso (' + playerName + ' → ' + club.club + ')</div>' +
          '<div class="chile-bar-row">' +
            '<div class="chile-bar-label"><span>' + tmBarLabel + '</span><strong class="tabular" style="color:' + (isPeak ? '#f4d27a' : '#78d2c9') + ';">' + fmtM(tmVal) + '</strong></div>' +
            '<div class="chile-bar-track"><div class="chile-bar-fill" style="width:' + pctTm + '%;background:' + (isPeak ? '#c47f17' : '#1b6b63') + ';"></div></div>' +
          '</div>' +
          '<div class="chile-bar-row">' +
            '<div class="chile-bar-label"><span>Si solo creciera según inflación BCE (+2,14%)</span><strong class="tabular" style="color:#b8d8d4;">' + fmtM(bcePrice) + '</strong></div>' +
            '<div class="chile-bar-track"><div class="chile-bar-fill" style="width:' + pctBce + '%;background:#4a9b92;"></div></div>' +
          '</div>' +
          '<div class="chile-bar-row">' +
            '<div class="chile-bar-label"><span>Escenario base · Sobrecosto ponderado ' + club.club + ' (+' + fmtP(club.weightedPct) + ')</span><strong class="tabular" style="color:#ffffff;">' + fmtM(weightedPrice) + '</strong></div>' +
            '<div class="chile-bar-track"><div class="chile-bar-fill" style="width:' + pctW + '%;background:#d97706;"></div></div>' +
          '</div>' +
          '<div class="chile-bar-row">' +
            '<div class="chile-bar-label"><span>Escenario promedio operación ' + club.club + ' (+' + fmtP(club.avgDef) + ')</span><strong class="tabular" style="color:#ff8080;">' + fmtM(avgDealPrice) + '</strong></div>' +
            '<div class="chile-bar-track"><div class="chile-bar-fill" style="width:' + pctA + '%;background:#c82829;"></div></div>' +
          '</div>';
      }

      const prec = pickBestPrecedent(tmVal, club.club);
      const coloMulti = (avgDealPrice / 16.8).toFixed(1).replace(".", ",");
      const palestinoPct = Math.round((avgDealPrice / 9.1) * 100);
      const scaleText = avgDealPrice >= 20
        ? 'equivalente a <strong>' + coloMulti + ' planteles completos de Colo-Colo (€16,8M)</strong>.'
        : 'equivalente al <strong>' + palestinoPct + '% del plantel completo de Palestino (€9,1M)</strong> o al <strong>' + Math.round((avgDealPrice / 16.8) * 100) + '% del plantel total de Colo-Colo (€16,8M)</strong>.';
      const peakCaveat = isPeak ? ' <em>(Cálculo basado en su mejor cotización histórica en Transfermarkt, no en su valor vigente)</em>.' : '';

      $("chilePrecedentNote").innerHTML =
        '<strong>Escala fútbol chileno:</strong> Si <strong>' + club.club + '</strong> aplicara su recargo promedio histórico (+' + fmtP(club.avgDef) + ') por <strong>' + playerName + '</strong>, el cheque alcanzaría <strong>' + fmtM(avgDealPrice) + '</strong> —' + scaleText + peakCaveat + '<br>' +
        '<span style="display:inline-block;margin-top:6px;color:#a8b2ba;font-size:12.5px;"><strong>Precedente real en nuestra base (997 traspasos):</strong> Cuando el <strong>' + prec.buyer + '</strong> fichó desde América a <strong>' + prec.jugador + '</strong> (' + prec.orig + ', temp. ' + prec.temp + '), su tasación en Transfermarkt era de <strong>' + fmtM(prec.est) + '</strong>, pero terminó pagando <strong>' + fmtM(prec.paid) + '</strong> (<strong class="tabular" style="color:#ff8080;">+' + prec.def + '% de sobreprecio</strong>).</span>';
    }

    document.querySelectorAll("[data-cl-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("[data-cl-filter]").forEach(function (x) { x.classList.remove("active"); });
        btn.classList.add("active");
        clFilterMode = btn.getAttribute("data-cl-filter");
        if (clFilterMode === "Custom") {
          if (clSelectWrap) clSelectWrap.style.display = "none";
          if (clCustomWrap) clCustomWrap.classList.add("visible");
        } else {
          if (clSelectWrap) clSelectWrap.style.display = "block";
          if (clCustomWrap) clCustomWrap.classList.remove("visible");
          populateChilePlayers();
        }
        updateChileScouter();
      });
    });

    clSelect.addEventListener("change", updateChileScouter);
    plBuyerSel.addEventListener("change", updateChileScouter);
    if (clCustomName) clCustomName.addEventListener("input", updateChileScouter);
    if (clCustomVal) clCustomVal.addEventListener("input", updateChileScouter);

    populateChilePlayers();
    updateChileScouter();
  }

  /* ==========================================================================
     6. METHODOLOGY TABLE & SHARE BUTTONS
     ========================================================================== */
  let sKey = "overpay", sAsc = false, sTerm = "";
  function renderTable() {
    if (!$("clubsTableBody")) return;
    $("clubsTableBody").innerHTML = CLUB_DATA.filter(function (c) {
      return c.club.toLowerCase().indexOf(sTerm.toLowerCase()) !== -1;
    }).sort(function (a, b) {
      return sAsc ? a[sKey] - b[sKey] : b[sKey] - a[sKey];
    }).map(function (c) {
      return '<tr>' +
        '<td style="color:var(--ink-primary);font-weight:700;">' + c.club + '</td>' +
        '<td class="num">' + c.count + '</td>' +
        '<td class="num">' + fmtM(c.paid) + '</td>' +
        '<td class="num" style="color:var(--data-market);font-weight:600;">' + fmtM(c.est) + '</td>' +
        '<td class="num" style="color:var(--data-overpay);font-weight:700;">+' + fmtM(c.overpay) + '</td>' +
        '<td class="num">' + fmtP(c.avgDef) + '</td>' +
        '<td class="num">' + fmtP(c.weightedPct) + '</td>' +
        '</tr>';
    }).join("");
  }
  document.querySelectorAll("[data-sort]").forEach(function (b) {
    b.addEventListener("click", function () {
      const k = b.getAttribute("data-sort");
      if (sKey === k) sAsc = !sAsc;
      else { sKey = k; sAsc = false; }
      document.querySelectorAll("[data-sort]").forEach(function (x) {
        x.classList.remove("active");
        x.textContent = x.textContent.replace(" ↓", "").replace(" ↑", "");
      });
      b.classList.add("active");
      b.textContent += sAsc ? " ↑" : " ↓";
      renderTable();
    });
  });
  if ($("clubSearch")) {
    $("clubSearch").addEventListener("input", function (e) {
      sTerm = e.target.value || "";
      renderTable();
    });
  }
  renderTable();

  const st = encodeURIComponent("El Impuesto Premier League: por qué los clubes ingleses pagan un 30% de sobreprecio en el mercado de fichajes (€4.555M en 997 operaciones).");
  const pu = encodeURIComponent(window.location.href);
  if ($("shareWhatsapp")) $("shareWhatsapp").href = "https://api.whatsapp.com/send?text=" + st + "%20" + pu;
  if ($("shareX")) $("shareX").href = "https://twitter.com/intent/tweet?text=" + st + "&url=" + pu;
  if ($("copyLinkBtn")) {
    $("copyLinkBtn").addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(window.location.href).then(function () {
          $("copyLinkLabel").textContent = "¡Enlace copiado!";
          setTimeout(function () { $("copyLinkLabel").textContent = "Copiar enlace"; }, 2000);
        });
      }
    });
  }
})();
