param($Dir,$Port=8765)
$l=New-Object Net.HttpListener;$l.Prefixes.Add("http://localhost:$Port/");$l.Start();$end=(Get-Date).AddMinutes(60)
while((Get-Date) -lt $end){$t=$l.BeginGetContext($null,$null);while(-not $t.AsyncWaitHandle.WaitOne(1000)){if((Get-Date) -ge $end){$l.Stop();exit}}
 $c=$l.EndGetContext($t);$r=$c.Response;try{$r.Headers.Add('Access-Control-Allow-Origin','https://partner.microsoft.com');$r.Headers.Add('Access-Control-Allow-Private-Network','true');$r.Headers.Add('Cache-Control','no-store')
 if($c.Request.HttpMethod -eq 'OPTIONS'){$r.StatusCode=204}else{$n=[IO.Path]::GetFileName([Uri]::UnescapeDataString($c.Request.Url.AbsolutePath))
 if($n -eq ''){$b=[Text.Encoding]::UTF8.GetBytes((@(Get-ChildItem -File $Dir|%{"$($_.Name)`t$($_.Length)"}) -join "`n"));$r.OutputStream.Write($b,0,$b.Length)}
 else{$f=[IO.File]::OpenRead((Join-Path $Dir $n));$r.ContentLength64=$f.Length;$f.CopyTo($r.OutputStream,1048576);$f.Close()}}}catch{}finally{try{$r.Close()}catch{}}}
