<?php
$files = glob('C:\\Users\\dell\\Downloads\\*FullStack.docx');
if (!$files) {
    die("No file found\n");
}
$file = $files[0];
$zip = new ZipArchive;
if ($zip->open($file) === true) {
    $data = $zip->getFromName('word/document.xml');
    if ($data !== false) {
        // Simple strip tags
        $text = strip_tags(str_replace('</w:p>', "\n", $data));
        echo $text;
    } else {
        echo "Could not read word/document.xml\n";
    }
    $zip->close();
} else {
    echo "Could not open ZIP\n";
}
