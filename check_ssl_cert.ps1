$domain = "summit.stage-x.space"
$req = [System.Net.HttpWebRequest]::Create("https://$domain")
try {
    $req.GetResponse() | Out-Null
} catch {}
$cert = $req.ServicePoint.Certificate
if ($cert) {
    Write-Host "Cert Subject: $($cert.Subject)"
    Write-Host "Cert Issuer: $($cert.Issuer)"
    $cert2 = [System.Security.Cryptography.X509Certificates.X509Certificate2]::new($cert)
    foreach ($ext in $cert2.Extensions) {
        if ($ext.Oid.FriendlyName -eq "Subject Alternative Name") {
            Write-Host "SAN: $($ext.Format($true))"
        }
    }
} else {
    Write-Host "No cert found!"
}
