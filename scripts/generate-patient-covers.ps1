$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
Add-Type -TypeDefinition @'
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;
public static class PatientVideoCover {
  [StructLayout(LayoutKind.Sequential)] public struct Size { public int width; public int height; }
  [ComImport, Guid("bcc18b79-ba16-442f-80c4-8a59c30c463b"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface IImageFactory { void GetImage(Size size, uint flags, out IntPtr bitmap); }
  [DllImport("shell32.dll", CharSet = CharSet.Unicode, PreserveSig = false)]
  static extern void SHCreateItemFromParsingName(string path, IntPtr context, ref Guid id, [MarshalAs(UnmanagedType.Interface)] out IImageFactory factory);
  [DllImport("gdi32.dll")] static extern bool DeleteObject(IntPtr handle);
  public static void Save(string input, string output) {
    Guid id = new Guid("bcc18b79-ba16-442f-80c4-8a59c30c463b");
    IImageFactory factory;
    SHCreateItemFromParsingName(input, IntPtr.Zero, ref id, out factory);
    IntPtr handle = IntPtr.Zero;
    try {
      factory.GetImage(new Size { width = 720, height = 1280 }, 0x8, out handle);
      using (Bitmap image = Image.FromHbitmap(handle)) { image.Save(output, ImageFormat.Jpeg); }
    } finally {
      if (handle != IntPtr.Zero) DeleteObject(handle);
      Marshal.ReleaseComObject(factory);
    }
  }
}
'@ -ReferencedAssemblies System.Drawing
$scriptDirectory = if ($PSScriptRoot) { $PSScriptRoot } else { Join-Path $PWD 'scripts' }
$patientDirectory = Join-Path (Split-Path $scriptDirectory -Parent) 'public/pacientes'
Get-ChildItem -LiteralPath $patientDirectory -Filter '*.mp4' | ForEach-Object {
  $destination = Join-Path $patientDirectory ($_.BaseName + '-capa.jpg')
  [PatientVideoCover]::Save($_.FullName, $destination)
  Write-Output (Split-Path $destination -Leaf)
}
