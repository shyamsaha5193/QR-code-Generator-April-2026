function generateQR()
{
	let text = document.getElementById("qr-text").value;
	if(!text)
	{
		alert("there is no text input");
		return;
	}		
	let typeNumber = 4;
	let errorCorrectionLevel='H';
	let qr = qrcode(typeNumber,errorCorrectionLevel);
	qr.addData(text);
	qr.make();
	let qrImage=qr.createImgTag(5,4);
	document.getElementById('qrcode-placeholder').innerHTML=qrImage ;

}