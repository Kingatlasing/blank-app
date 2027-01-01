param($Delta,$Old,$New,$Key,$Iv)
$ErrorActionPreference='Stop'
function H($s){$b=New-Object byte[] ($s.Length/2);for($i=0;$i -lt $b.Length;$i++){$b[$i]=[Convert]::ToByte($s.Substring($i*2,2),16)};,$b}
$a=[Security.Cryptography.Aes]::Create();$a.Key=H $Key;$a.IV=H $Iv
$e=[IO.File]::ReadAllBytes($Delta);$p=$a.CreateDecryptor().TransformFinalBlock($e,0,$e.Length)
$n=[BitConverter]::ToUInt32($p,0);$j=[Text.Encoding]::UTF8.GetString($p,4,$n);$base=4+$n
Add-Type -AssemblyName System.Web.Extensions;$s=New-Object Web.Script.Serialization.JavaScriptSerializer;$s.MaxJsonLength=[int]::MaxValue;$F=$s.DeserializeObject($j)
foreach($f in $F){$rel=$f[0].Replace('/','\');$out=Join-Path $New $rel;New-Item -ItemType Directory -Force (Split-Path $out)|Out-Null
 if($f[3].Count -eq 0){Copy-Item -LiteralPath (Join-Path $Old $rel) -Destination $out}
 else{$w=[IO.File]::Create($out);$op=Join-Path $Old $rel;$r=$null;if(Test-Path -LiteralPath $op){$r=[IO.File]::OpenRead($op)}
  foreach($o in $f[3]){if($o[0] -eq 1){$w.Write($p,$base+$o[1],$o[2])}else{[void]$r.Seek($o[1],0);$b=New-Object byte[] $o[2];$g=0;while($g -lt $b.Length){$q=$r.Read($b,$g,$b.Length-$g);if($q -le 0){throw 'short read'};$g+=$q};$w.Write($b,0,$b.Length)}}
  $w.Close();if($r){$r.Close()}}
 $h=(Get-FileHash -LiteralPath $out -Algorithm SHA256).Hash.ToLower();if($h -ne $f[2]){throw "hash mismatch $rel"}}
"OK $($F.Count) files"
