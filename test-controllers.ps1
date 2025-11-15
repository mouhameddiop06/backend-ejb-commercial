# Tests CRUD Complets - Un controlleur a la fois avec tous ses verbes
$baseUrl = "http://localhost:8080/backendEJB-1.0-SNAPSHOT/api"
$passed = 0
$failed = 0

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "   TESTS CONTROLLEURS - PACKAGE SYSTEM" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

# ========================================
# 1. PERSONNE CONTROLLER
# ========================================
Write-Host "`n=== 1. PERSONNE CONTROLLER ===" -ForegroundColor Yellow

Write-Host "`n[1.1] GET All Personnes" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/personnes" -Method GET -UseBasicParsing
    $data = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Count: $($data.Count)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[1.2] POST Personne (Create)" -ForegroundColor White
$personneData = @{
    nom="TEST_PERSONNE"
    prenom="Prenom Test"
    adresse="Adresse Test"
    telephone="221771111111"
    email="test.personne@test.sn"
    sexe="M"
    etat=$true
    profile=@{id=1}
} | ConvertTo-Json
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/personnes" -Method POST -Body $personneData -ContentType "application/json" -UseBasicParsing
    $p = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Created ID: $($p.id), Nom: $($p.nom)" -ForegroundColor Green
    $global:personneId = $p.id
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[1.3] GET Personne by ID" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/personnes/$global:personneId" -Method GET -UseBasicParsing
    $p = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Retrieved: $($p.nom) $($p.prenom)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[1.4] PUT Personne (Update)" -ForegroundColor White
$updateData = @{
    id=$global:personneId
    nom="TEST_PERSONNE_MODIFIE"
    prenom="Prenom Modifie"
    adresse="Adresse Modifiee"
    telephone="221771111111"
    email="test.personne@test.sn"
    sexe="M"
    etat=$true
    profile=@{id=1}
} | ConvertTo-Json
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/personnes/$global:personneId" -Method PUT -Body $updateData -ContentType "application/json" -UseBasicParsing
    $p = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Updated: $($p.nom)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[1.5] GET Personne by Email" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/personnes/email/test.personne@test.sn" -Method GET -UseBasicParsing
    $p = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Found by email: $($p.nom)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[1.6] DELETE Personne" -ForegroundColor White
try { 
    Invoke-WebRequest -Uri "$baseUrl/system/personnes/$global:personneId" -Method DELETE -UseBasicParsing | Out-Null
    Write-Host "SUCCESS - Deleted ID: $global:personneId" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`nPersonneController: 6 tests termines`n" -ForegroundColor Yellow
Start-Sleep -Seconds 1

# ========================================
# 2. PROFILE CONTROLLER
# ========================================
Write-Host "`n=== 2. PROFILE CONTROLLER ===" -ForegroundColor Yellow

Write-Host "`n[2.1] GET All Profiles" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/profiles" -Method GET -UseBasicParsing
    $data = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Count: $($data.Count)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[2.2] POST Profile (Create)" -ForegroundColor White
$profileData = @{
    libelle="TEST_PROFILE"
    description="Profile de test"
    etat=$true
} | ConvertTo-Json
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/profiles" -Method POST -Body $profileData -ContentType "application/json" -UseBasicParsing
    $p = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Created ID: $($p.id), Libelle: $($p.libelle)" -ForegroundColor Green
    $global:profileId = $p.id
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[2.3] GET Profile by ID" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/profiles/$global:profileId" -Method GET -UseBasicParsing
    $p = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Retrieved: $($p.libelle)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[2.4] PUT Profile (Update)" -ForegroundColor White
$updateData = @{
    id=$global:profileId
    libelle="TEST_PROFILE_MODIFIE"
    description="Profile de test modifie"
    etat=$true
} | ConvertTo-Json
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/profiles/$global:profileId" -Method PUT -Body $updateData -ContentType "application/json" -UseBasicParsing
    $p = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Updated: $($p.libelle)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[2.5] DELETE Profile" -ForegroundColor White
try { 
    Invoke-WebRequest -Uri "$baseUrl/system/profiles/$global:profileId" -Method DELETE -UseBasicParsing | Out-Null
    Write-Host "SUCCESS - Deleted ID: $global:profileId" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`nProfileController: 5 tests termines`n" -ForegroundColor Yellow
Start-Sleep -Seconds 1

# ========================================
# 3. ROLE CONTROLLER
# ========================================
Write-Host "`n=== 3. ROLE CONTROLLER ===" -ForegroundColor Yellow

Write-Host "`n[3.1] GET All Roles" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/roles" -Method GET -UseBasicParsing
    $data = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Count: $($data.Count)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[3.2] POST Role (Create)" -ForegroundColor White
$roleData = @{
    libelle="TEST_ROLE"
    description="Role de test"
    datecreation="2025-11-13"
    etat=$true
} | ConvertTo-Json
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/roles" -Method POST -Body $roleData -ContentType "application/json" -UseBasicParsing
    $p = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Created ID: $($p.id), Libelle: $($p.libelle)" -ForegroundColor Green
    $global:roleId = $p.id
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[3.3] GET Role by ID" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/roles/$global:roleId" -Method GET -UseBasicParsing
    $p = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Retrieved: $($p.libelle)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[3.4] PUT Role (Update)" -ForegroundColor White
$updateData = @{
    id=$global:roleId
    libelle="TEST_ROLE_MODIFIE"
    description="Role de test modifie"
    datecreation="2025-11-13"
    etat=$true
} | ConvertTo-Json
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/roles/$global:roleId" -Method PUT -Body $updateData -ContentType "application/json" -UseBasicParsing
    $p = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Updated: $($p.libelle)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[3.5] DELETE Role" -ForegroundColor White
try { 
    Invoke-WebRequest -Uri "$baseUrl/system/roles/$global:roleId" -Method DELETE -UseBasicParsing | Out-Null
    Write-Host "SUCCESS - Deleted ID: $global:roleId" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`nRoleController: 5 tests termines`n" -ForegroundColor Yellow
Start-Sleep -Seconds 1

# ========================================
# 4. PERMISSION CONTROLLER (avec Many-to-Many)
# ========================================
Write-Host "`n=== 4. PERMISSION CONTROLLER ===" -ForegroundColor Yellow

Write-Host "`n[4.1] GET All Permissions" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/permissions" -Method GET -UseBasicParsing
    $data = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Count: $($data.Count)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[4.2] POST Permission (Create)" -ForegroundColor White
$permData = @{
    libelle="TEST_PERMISSION"
    description="Permission de test"
    etat=$true
} | ConvertTo-Json
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/permissions" -Method POST -Body $permData -ContentType "application/json" -UseBasicParsing
    $p = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Created ID: $($p.id), Libelle: $($p.libelle)" -ForegroundColor Green
    $global:permId = $p.id
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[4.3] GET Permission by ID" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/permissions/$global:permId" -Method GET -UseBasicParsing
    $p = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Retrieved: $($p.libelle)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[4.4] PUT Permission (Update)" -ForegroundColor White
$updateData = @{
    id=$global:permId
    libelle="TEST_PERMISSION_MODIFIE"
    description="Permission de test modifie"
    etat=$true
} | ConvertTo-Json
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/permissions/$global:permId" -Method PUT -Body $updateData -ContentType "application/json" -UseBasicParsing
    $p = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Updated: $($p.libelle)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[4.5] POST Role (pour tests Many-to-Many)" -ForegroundColor White
$roleData = @{
    libelle="ROLE_TEST_MTM"
    description="Role pour test M2M"
    datecreation="2025-11-13"
    etat=$true
} | ConvertTo-Json
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/roles" -Method POST -Body $roleData -ContentType "application/json" -UseBasicParsing
    $p = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Created Role ID: $($p.id)" -ForegroundColor Green
    $global:testRoleId = $p.id
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[4.6] PUT Add Permission to Role" -ForegroundColor White
try { 
    Invoke-WebRequest -Uri "$baseUrl/system/permissions/$global:permId/addToRole/$global:testRoleId" -Method PUT -UseBasicParsing | Out-Null
    Write-Host "SUCCESS - Permission added to Role" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[4.7] GET Permissions by Role" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/permissions/role/$global:testRoleId" -Method GET -UseBasicParsing
    $data = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Permissions for role: $($data.Count)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[4.8] PUT Remove Permission from Role" -ForegroundColor White
try { 
    Invoke-WebRequest -Uri "$baseUrl/system/permissions/$global:permId/removeFromRole/$global:testRoleId" -Method PUT -UseBasicParsing | Out-Null
    Write-Host "SUCCESS - Permission removed from Role" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[4.9] DELETE Test Role" -ForegroundColor White
try { 
    Invoke-WebRequest -Uri "$baseUrl/system/roles/$global:testRoleId" -Method DELETE -UseBasicParsing | Out-Null
    Write-Host "SUCCESS - Deleted test role" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[4.10] DELETE Permission" -ForegroundColor White
try { 
    Invoke-WebRequest -Uri "$baseUrl/system/permissions/$global:permId" -Method DELETE -UseBasicParsing | Out-Null
    Write-Host "SUCCESS - Deleted ID: $global:permId" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`nPermissionController: 10 tests termines`n" -ForegroundColor Yellow
Start-Sleep -Seconds 1

# ========================================
# 5. SOCIETE CONTROLLER
# ========================================
Write-Host "`n=== 5. SOCIETE CONTROLLER ===" -ForegroundColor Yellow

Write-Host "`n[5.1] GET All Societes" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/societes" -Method GET -UseBasicParsing
    $data = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Count: $($data.Count)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[5.2] POST Societe (Create)" -ForegroundColor White
$societeData = @{
    nom="TEST_SOCIETE"
    adresse="Adresse Test"
    telephone="221338888888"
    email="test.societe@test.sn"
    etat=$true
} | ConvertTo-Json
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/societes" -Method POST -Body $societeData -ContentType "application/json" -UseBasicParsing
    $p = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Created ID: $($p.id), Nom: $($p.nom)" -ForegroundColor Green
    $global:societeId = $p.id
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[5.3] GET Societe by ID" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/societes/$global:societeId" -Method GET -UseBasicParsing
    $p = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Retrieved: $($p.nom)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[5.4] PUT Societe (Update)" -ForegroundColor White
$updateData = @{
    id=$global:societeId
    nom="TEST_SOCIETE_MODIFIEE"
    adresse="Adresse Test Modifiee"
    telephone="221338888888"
    email="test.societe@test.sn"
    etat=$true
} | ConvertTo-Json
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/societes/$global:societeId" -Method PUT -Body $updateData -ContentType "application/json" -UseBasicParsing
    $p = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Updated: $($p.nom)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[5.5] DELETE Societe" -ForegroundColor White
try { 
    Invoke-WebRequest -Uri "$baseUrl/system/societes/$global:societeId" -Method DELETE -UseBasicParsing | Out-Null
    Write-Host "SUCCESS - Deleted ID: $global:societeId" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`nSocieteController: 5 tests termines`n" -ForegroundColor Yellow
Start-Sleep -Seconds 1

# ========================================
# 6. COMPTE CONTROLLER
# ========================================
Write-Host "`n=== 6. COMPTE CONTROLLER ===" -ForegroundColor Yellow

Write-Host "`n[6.1] GET All Comptes" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/comptes" -Method GET -UseBasicParsing
    $data = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Count: $($data.Count)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[6.2] POST Compte (Create)" -ForegroundColor White
$compteData = @{
    identifiant="test_compte"
    motdepasse="password123"
    datecreation="2025-11-13"
    etat="actif"
    personne=@{id=2}
    role=@{id=4}
} | ConvertTo-Json
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/comptes" -Method POST -Body $compteData -ContentType "application/json" -UseBasicParsing
    $p = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Created ID: $($p.id), Identifiant: $($p.identifiant)" -ForegroundColor Green
    $global:compteId = $p.id
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[6.3] GET Compte by ID" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/comptes/$global:compteId" -Method GET -UseBasicParsing
    $p = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Retrieved: $($p.identifiant)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[6.4] PUT Compte (Update)" -ForegroundColor White
$updateData = @{
    id=$global:compteId
    identifiant="test_compte_modifie"
    motdepasse="newpassword456"
    datecreation="2025-11-13"
    etat="actif"
    personne=@{id=2}
    role=@{id=4}
} | ConvertTo-Json
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/comptes/$global:compteId" -Method PUT -Body $updateData -ContentType "application/json" -UseBasicParsing
    $p = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Updated: $($p.identifiant)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[6.5] DELETE Compte" -ForegroundColor White
try { 
    Invoke-WebRequest -Uri "$baseUrl/system/comptes/$global:compteId" -Method DELETE -UseBasicParsing | Out-Null
    Write-Host "SUCCESS - Deleted ID: $global:compteId" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`nCompteController: 5 tests termines`n" -ForegroundColor Yellow
Start-Sleep -Seconds 1

# ========================================
# 7. HISTORIQUE DE CONNEXION CONTROLLER
# ========================================
Write-Host "`n=== 7. HISTORIQUE DE CONNEXION CONTROLLER ===" -ForegroundColor Yellow

Write-Host "`n[7.1] GET All HistoriqueDeConnexions" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/historique-connexions" -Method GET -UseBasicParsing
    $data = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Count: $($data.Count)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[7.2] POST HistoriqueDeConnexion (Create)" -ForegroundColor White
$historiqueData = @{
    dateconnexion="2025-11-13"
    compte=@{id=1}
} | ConvertTo-Json
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/historique-connexions" -Method POST -Body $historiqueData -ContentType "application/json" -UseBasicParsing
    $h = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Created ID: $($h.id)" -ForegroundColor Green
    $global:historiqueId = $h.id
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[7.3] GET HistoriqueDeConnexion by ID" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/historique-connexions/$global:historiqueId" -Method GET -UseBasicParsing
    $h = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Retrieved: ID $($h.id)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[7.4] PUT HistoriqueDeConnexion (Update)" -ForegroundColor White
$updateData = @{
    id=$global:historiqueId
    dateconnexion="2025-11-14"
    compte=@{id=1}
} | ConvertTo-Json
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/historique-connexions/$global:historiqueId" -Method PUT -Body $updateData -ContentType "application/json" -UseBasicParsing
    $h = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Updated: dateconnexion modifiee" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[7.5] DELETE HistoriqueDeConnexion" -ForegroundColor White
try { 
    Invoke-WebRequest -Uri "$baseUrl/system/historique-connexions/$global:historiqueId" -Method DELETE -UseBasicParsing | Out-Null
    Write-Host "SUCCESS - Deleted ID: $global:historiqueId" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`nHistoriqueDeConnexionController: 5 tests termines`n" -ForegroundColor Yellow
Start-Sleep -Seconds 1

# ========================================
# 8. CLIENT CONTROLLER
# ========================================
Write-Host "`n=== 8. CLIENT CONTROLLER ===" -ForegroundColor Yellow

Write-Host "`n[8.1] GET All Clients" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/clients" -Method GET -UseBasicParsing
    $data = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Count: $($data.Count)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[8.2] POST Client (Create)" -ForegroundColor White
$clientData = @{
    id=@{idpersonne=2}
    personne=@{id=2}
    matricule="CLIENT-001"
} | ConvertTo-Json
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/clients" -Method POST -Body $clientData -ContentType "application/json" -UseBasicParsing
    $c = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Created Client with matricule: $($c.matricule)" -ForegroundColor Green
    $global:clientIdPersonne = $c.id.idpersonne
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[8.3] GET Client by ID" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/clients/$global:clientIdPersonne" -Method GET -UseBasicParsing
    $c = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Retrieved: matricule $($c.matricule)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[8.4] PUT Client (Update)" -ForegroundColor White
$updateData = @{
    id=@{idpersonne=$global:clientIdPersonne}
    personne=@{id=$global:clientIdPersonne}
    matricule="CLIENT-001-UPDATED"
} | ConvertTo-Json
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/clients" -Method PUT -Body $updateData -ContentType "application/json" -UseBasicParsing
    $c = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Updated: $($c.matricule)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[8.5] DELETE Client" -ForegroundColor White
try { 
    Invoke-WebRequest -Uri "$baseUrl/system/clients/$global:clientIdPersonne" -Method DELETE -UseBasicParsing | Out-Null
    Write-Host "SUCCESS - Deleted Client ID: $global:clientIdPersonne" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`nClientController: 5 tests termines`n" -ForegroundColor Yellow
Start-Sleep -Seconds 1

# ========================================
# 9. COLLABORATEUR CONTROLLER
# ========================================
Write-Host "`n=== 9. COLLABORATEUR CONTROLLER ===" -ForegroundColor Yellow

Write-Host "`n[9.1] GET All Collaborateurs" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/collaborateurs" -Method GET -UseBasicParsing
    $data = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Count: $($data.Count)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[9.2] POST Collaborateur (Create)" -ForegroundColor White
$collabData = @{
    id=@{idpersonne=3; idsociete=3}
    personne=@{id=3}
    societe=@{id=3}
    label="Responsable Commercial"
    datecreation="2025-11-13"
    description="Collaborateur test"
} | ConvertTo-Json
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/collaborateurs" -Method POST -Body $collabData -ContentType "application/json" -UseBasicParsing
    $c = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Created Collaborateur: $($c.label)" -ForegroundColor Green
    $global:collabIdPersonne = $c.id.idpersonne
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[9.3] GET Collaborateur by ID" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/collaborateurs/$global:collabIdPersonne" -Method GET -UseBasicParsing
    $c = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Retrieved: $($c.label)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[9.4] PUT Collaborateur (Update)" -ForegroundColor White
$updateData = @{
    id=@{idpersonne=$global:collabIdPersonne; idsociete=3}
    personne=@{id=$global:collabIdPersonne}
    societe=@{id=3}
    label="Directeur Commercial"
    datecreation="2025-11-13"
    description="Collaborateur test modifie"
} | ConvertTo-Json
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/collaborateurs" -Method PUT -Body $updateData -ContentType "application/json" -UseBasicParsing
    $c = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Updated: $($c.label)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[9.5] DELETE Collaborateur" -ForegroundColor White
try { 
    Invoke-WebRequest -Uri "$baseUrl/system/collaborateurs/$global:collabIdPersonne" -Method DELETE -UseBasicParsing | Out-Null
    Write-Host "SUCCESS - Deleted Collaborateur ID: $global:collabIdPersonne" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`nCollaborateurController: 5 tests termines`n" -ForegroundColor Yellow
Start-Sleep -Seconds 1

# ========================================
# 10. CASQUETTE CONTROLLER
# ========================================
Write-Host "`n=== 10. CASQUETTE CONTROLLER ===" -ForegroundColor Yellow

Write-Host "`n[10.1] GET All Casquettes" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/casquettes" -Method GET -UseBasicParsing
    $data = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Count: $($data.Count)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[10.2] POST Casquette (Create)" -ForegroundColor White
# Casquette needs a collaborateur - we'll create a new one for this test
$tempCollabData = @{
    id=@{idpersonne=4; idsociete=3}
    personne=@{id=4}
    societe=@{id=3}
    label="Test pour Casquette"
    datecreation="2025-11-13"
    description="Collaborateur temporaire pour test casquette"
} | ConvertTo-Json
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/collaborateurs" -Method POST -Body $tempCollabData -ContentType "application/json" -UseBasicParsing
    $tempCollab = $r.Content | ConvertFrom-Json
    $global:tempCollabIdPersonne = $tempCollab.id.idpersonne
    $global:tempCollabIdCollaborateur = $tempCollab.id.idcollaborateur
} catch {
    Write-Host "WARNING - Could not create temp collaborateur: $($_.Exception.Message)" -ForegroundColor Yellow
}

$casquetteData = @{
    libelle="ADMINISTRATEUR_SYSTEME"
    collaborateur=@{
        id=@{idpersonne=$global:tempCollabIdPersonne; idcollaborateur=$global:tempCollabIdCollaborateur}
    }
} | ConvertTo-Json -Depth 3
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/casquettes" -Method POST -Body $casquetteData -ContentType "application/json" -UseBasicParsing
    $c = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Created ID: $($c.id), Libelle: $($c.libelle)" -ForegroundColor Green
    $global:casquetteId = $c.id
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[10.3] GET Casquette by ID" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/casquettes/$global:casquetteId" -Method GET -UseBasicParsing
    $c = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Retrieved: $($c.libelle)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[10.4] PUT Casquette (Update)" -ForegroundColor White
$updateData = @{
    id=$global:casquetteId
    libelle="SUPER_ADMIN_SYSTEME"
    collaborateur=@{
        id=@{idpersonne=$global:tempCollabIdPersonne; idcollaborateur=$global:tempCollabIdCollaborateur}
    }
} | ConvertTo-Json -Depth 3
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/casquettes" -Method PUT -Body $updateData -ContentType "application/json" -UseBasicParsing
    $c = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Updated: $($c.libelle)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[10.5] DELETE Casquette" -ForegroundColor White
try { 
    Invoke-WebRequest -Uri "$baseUrl/system/casquettes/$global:casquetteId" -Method DELETE -UseBasicParsing | Out-Null
    Write-Host "SUCCESS - Deleted ID: $global:casquetteId" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

# Clean up temp collaborateur
Write-Host "`n[10.6] DELETE Temp Collaborateur" -ForegroundColor White
try { 
    Invoke-WebRequest -Uri "$baseUrl/system/collaborateurs/$global:tempCollabIdPersonne" -Method DELETE -UseBasicParsing | Out-Null
    Write-Host "SUCCESS - Deleted temp collaborateur" -ForegroundColor Green
} catch { 
    Write-Host "WARNING - Could not delete temp collaborateur: $($_.Exception.Message)" -ForegroundColor Yellow
}

Write-Host "`nCasquetteController: 5 tests termines`n" -ForegroundColor Yellow
Start-Sleep -Seconds 1

# ========================================
# 11. COMPTE CONTROLLER - ENDPOINT SUPPLEMENTAIRE
# ========================================
Write-Host "`n=== 11. COMPTE CONTROLLER - RECHERCHE PAR IDENTIFIANT ===" -ForegroundColor Yellow

Write-Host "`n[11.1] GET Compte by Identifiant" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/comptes/identifiant/compteur_modifie" -Method GET -UseBasicParsing
    $c = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Found compte: $($c.identifiant)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`nCompteController (Supplementaire): 1 test termine`n" -ForegroundColor Yellow
Start-Sleep -Seconds 1

# ========================================
# 12. SECURITY CONTROLLER
# ========================================
Write-Host "`n=== 12. SECURITY CONTROLLER ===" -ForegroundColor Yellow

Write-Host "`n[12.1] POST Hash Password" -ForegroundColor White
$hashData = @{
    password="TestPassword123!"
} | ConvertTo-Json
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/security/hash" -Method POST -Body $hashData -ContentType "application/json" -UseBasicParsing
    $result = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Password hashed: $($result.hashedPassword.Substring(0, 20))..." -ForegroundColor Green
    $global:hashedPassword = $result.hashedPassword
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[12.2] POST Verify Password" -ForegroundColor White
$verifyData = @{
    password="TestPassword123!"
    hashedPassword=$global:hashedPassword
} | ConvertTo-Json
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/security/verify" -Method POST -Body $verifyData -ContentType "application/json" -UseBasicParsing
    $result = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Password verified: $($result.valid)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`n[12.3] GET Generate Temporary Password" -ForegroundColor White
try { 
    $r = Invoke-WebRequest -Uri "$baseUrl/system/security/generate-password" -Method GET -UseBasicParsing
    $result = $r.Content | ConvertFrom-Json
    Write-Host "SUCCESS - Generated password: $($result.temporaryPassword)" -ForegroundColor Green
    $passed++ 
} catch { 
    Write-Host "FAILED - $($_.Exception.Message)" -ForegroundColor Red
    $failed++ 
}

Write-Host "`nSecurityController: 3 tests termines`n" -ForegroundColor Yellow

# ========== RESUME FINAL ==========
Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "   RESUME FINAL DES TESTS" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Tests reussis: $passed" -ForegroundColor Green
Write-Host "Tests echoues: $failed" -ForegroundColor Red
$total = $passed + $failed
if ($total -gt 0) {
    $pourcentage = [math]::Round(($passed / $total) * 100, 2)
    Write-Host "Total tests: $total" -ForegroundColor White
    Write-Host "Taux de reussite: $pourcentage%" -ForegroundColor $(if ($pourcentage -ge 90) { "Green" } elseif ($pourcentage -ge 70) { "Yellow" } else { "Red" })
}
Write-Host "========================================`n" -ForegroundColor Cyan
