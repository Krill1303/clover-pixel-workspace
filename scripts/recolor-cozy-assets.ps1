param(
  [string]$SourceRoot = "E:\ASSET\DEMO_Cozy_UI_Pack_doboui\DEMO_Cozy_UI_Pack_doboui",
  [string]$OutDir = "e:\WEB\public\assets\clover-cozy"
)

Add-Type -AssemblyName System.Drawing

if (-not (Test-Path $OutDir)) {
  New-Item -ItemType Directory -Path $OutDir -Force | Out-Null
}

# Curated assets: Source relative path -> Target filename + mode ('green' or 'coral-outline')
$assets = @(
  @{ Src = "Icons\Icons Outline\64px\IconsOutline5_64px.png";           Out = "icon-energy.png";        Mode = "green" },
  @{ Src = "Icons\Icons Outline\64px\IconsOutline19_64px.png";          Out = "icon-plus.png";          Mode = "green" },
  @{ Src = "Icons\Icons Outline\64px\IconsOutline25_64px.png";          Out = "icon-close.png";         Mode = "coral" },
  @{ Src = "Icons\Icons Outline\64px\IconsOutline37_64px.png";          Out = "icon-heart.png";         Mode = "coral" },
  @{ Src = "Icons\Icons Outline\32px\IconsOutline24_32px.png";          Out = "icon-alert.png";         Mode = "coral" },
  @{ Src = "Checkboxes\Checkbox2_checked.png";                          Out = "checkbox-checked.png";   Mode = "green" },
  @{ Src = "Checkboxes\Checkbox2_unchecked.png";                        Out = "checkbox-unchecked.png"; Mode = "green" },
  @{ Src = "Arrows\BrownOutline\ArrowBrownOuline16.png";                Out = "arrow-left.png";         Mode = "green" },
  @{ Src = "Inventory\ItemSlots\ItemSlotsDefault\ItemSlot1.png";        Out = "slot-default.png";       Mode = "green" },
  @{ Src = "Inventory\ItemSlots\ItemSlotsSelected\ItemSlotSelected1.png"; Out = "slot-selected.png";    Mode = "green" },
  @{ Src = "Containers\Containers\NoteContainerSimple.png";             Out = "note-banner.png";        Mode = "green" },
  @{ Src = "Buttons\Round\RoundButton2_wood.png";                       Out = "pill-button.png";        Mode = "green" }
)

$code = @"
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public static class CozyRecolor {
  static readonly double[] Stops = { 0.0, 0.25, 0.48, 0.68, 0.85, 1.0 };
  static readonly int[,] GreenRamp = {
    { 0x1B, 0x43, 0x32 }, // #1B4332 dark outline
    { 0x26, 0x4E, 0x36 }, // #264E36 deep outline
    { 0x74, 0xC6, 0x9D }, // #74C69D fresh mid green
    { 0x95, 0xD5, 0xB2 }, // #95D5B2 mint pastel
    { 0xB7, 0xE4, 0xC7 }, // #B7E4C7 soft mint
    { 0xF6, 0xFB, 0xF7 }  // #F6FBF7 cream highlight
  };

  static void LerpRamp(double t, int[,] ramp, out byte r, out byte g, out byte b) {
    if (t <= 0) { r = (byte)ramp[0,0]; g = (byte)ramp[0,1]; b = (byte)ramp[0,2]; return; }
    if (t >= 1) { int n = Stops.Length - 1; r = (byte)ramp[n,0]; g = (byte)ramp[n,1]; b = (byte)ramp[n,2]; return; }
    for (int i = 0; i < Stops.Length - 1; i++) {
      if (t >= Stops[i] && t <= Stops[i + 1]) {
        double f = (t - Stops[i]) / (Stops[i + 1] - Stops[i]);
        r = (byte)Math.Round(ramp[i,0] + (ramp[i+1,0] - ramp[i,0]) * f);
        g = (byte)Math.Round(ramp[i,1] + (ramp[i+1,1] - ramp[i,1]) * f);
        b = (byte)Math.Round(ramp[i,2] + (ramp[i+1,2] - ramp[i,2]) * f);
        return;
      }
    }
    r = 0x95; g = 0xD5; b = 0xB2;
  }

  public static void Process(string srcPath, string dstPath, string mode) {
    using (var src = new Bitmap(srcPath))
    using (var bmp = new Bitmap(src.Width, src.Height, PixelFormat.Format32bppArgb)) {
      using (var g = Graphics.FromImage(bmp)) {
        g.DrawImage(src, 0, 0, src.Width, src.Height);
      }

      var rect = new Rectangle(0, 0, bmp.Width, bmp.Height);
      var data = bmp.LockBits(rect, ImageLockMode.ReadWrite, PixelFormat.Format32bppArgb);
      int bytes = Math.Abs(data.Stride) * bmp.Height;
      byte[] buf = new byte[bytes];
      Marshal.Copy(data.Scan0, buf, 0, bytes);

      for (int i = 0; i < bytes; i += 4) {
        byte a = buf[i + 3];
        if (a == 0) continue;

        double r = buf[i + 2] / 255.0;
        double g = buf[i + 1] / 255.0;
        double b = buf[i + 0] / 255.0;

        double max = Math.Max(r, Math.Max(g, b));
        double min = Math.Min(r, Math.Min(g, b));
        double lum = 0.299 * r + 0.587 * g + 0.114 * b;
        double sat = (max == 0) ? 0 : (max - min) / max;

        // Keep bright cream/white glyphs (checkmarks, +, x, !) crisp #FAFDF9
        if (lum >= 0.87 && sat <= 0.28) {
          buf[i + 2] = 0xFA;
          buf[i + 1] = 0xFD;
          buf[i + 0] = 0xF9;
          continue;
        }

        if (mode == "coral") {
          // Recolor dark outlines to #1B4332, soften red/coral fill to warm pastel #F28482
          if (lum < 0.36) {
            buf[i + 2] = 0x1B;
            buf[i + 1] = 0x43;
            buf[i + 0] = 0x32;
          } else {
            double k = Math.Min(1.0, Math.Max(0.0, (lum - 0.36) / 0.50));
            buf[i + 2] = (byte)Math.Round(0xE0 + (0xF6 - 0xE0) * k);
            buf[i + 1] = (byte)Math.Round(0x6C + (0x9E - 0x6C) * k);
            buf[i + 0] = (byte)Math.Round(0x6A + (0x9C - 0x6A) * k);
          }
          continue;
        }

        // Green pastel ramp (preserves crisp #1B4332 outlines & soft #74C69D/#95D5B2/#B7E4C7 body)
        byte nr, ng, nb;
        LerpRamp(lum, GreenRamp, out nr, out ng, out nb);
        buf[i + 2] = nr;
        buf[i + 1] = ng;
        buf[i + 0] = nb;
      }

      Marshal.Copy(buf, 0, data.Scan0, bytes);
      bmp.UnlockBits(data);
      bmp.Save(dstPath, ImageFormat.Png);
    }
  }
}
"@

Add-Type -TypeDefinition $code -ReferencedAssemblies System.Drawing

foreach ($item in $assets) {
  $srcPath = Join-Path $SourceRoot $item.Src
  $dstPath = Join-Path $OutDir $item.Out
  if (-not (Test-Path $srcPath)) {
    Write-Error "Missing source asset: $srcPath"
    exit 1
  }
  [CozyRecolor]::Process($srcPath, $dstPath, $item.Mode)
  Write-Output "OK: $($item.Out) ($($item.Mode))"
}
