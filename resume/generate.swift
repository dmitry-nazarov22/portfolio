import AppKit
import CoreGraphics
import CoreText
import Foundation

// Run from the repository root with:
// swift resume/generate.swift public/documents/CV-NAZAROV-DMITRY.pdf
let output = CommandLine.arguments.dropFirst().first ?? "public/documents/CV-NAZAROV-DMITRY.pdf"
let pageWidth: CGFloat = 595
let pageHeight: CGFloat = 842
var pageBox = CGRect(x: 0, y: 0, width: pageWidth, height: pageHeight)
guard let context = CGContext(consumer: CGDataConsumer(url: URL(fileURLWithPath: output) as CFURL)!, mediaBox: &pageBox, nil) else {
    fatalError("Could not create PDF")
}
let ink = NSColor(red: 0.10, green: 0.14, blue: 0.21, alpha: 1)
let muted = NSColor(red: 0.30, green: 0.35, blue: 0.42, alpha: 1)
let accent = NSColor(red: 0.19, green: 0.32, blue: 0.59, alpha: 1)
let rule = NSColor(red: 0.82, green: 0.86, blue: 0.91, alpha: 1)
let left: CGFloat = 42
let contentWidth = pageWidth - 2 * left

func text(_ value: String, x: CGFloat = 42, top: CGFloat, width: CGFloat = 511,
          size: CGFloat = 10.5, bold: Bool = false, color: NSColor = ink) {
    let font = NSFont.systemFont(ofSize: size, weight: bold ? .semibold : .regular)
    let paragraph = NSMutableParagraphStyle()
    paragraph.lineSpacing = 2
    let attributes: [NSAttributedString.Key: Any] = [
        .font: font, .foregroundColor: color, .paragraphStyle: paragraph
    ]
    let line = NSAttributedString(string: value, attributes: attributes)
    let setter = CTFramesetterCreateWithAttributedString(line)
    let bounds = CTFramesetterSuggestFrameSizeWithConstraints(setter, CFRange(location: 0, length: 0), nil,
        CGSize(width: width, height: 1000), nil)
    let height = ceil(bounds.height) + 4
    let rect = CGRect(x: x, y: pageHeight - top - height, width: width, height: height)
    let frame = CTFramesetterCreateFrame(setter, CFRange(location: 0, length: 0), CGPath(rect: rect, transform: nil), nil)
    CTFrameDraw(frame, context)
}

func line(at top: CGFloat, color: NSColor = rule) {
    context.setStrokeColor(color.cgColor)
    context.setLineWidth(0.7)
    context.move(to: CGPoint(x: left, y: pageHeight - top))
    context.addLine(to: CGPoint(x: pageWidth - left, y: pageHeight - top))
    context.strokePath()
}

func section(_ title: String, at top: CGFloat) {
    text(title.uppercased(), top: top, size: 11, bold: true, color: accent)
    line(at: top + 20)
}

func project(_ title: String, _ description: String, _ stack: String, at top: CGFloat) {
    text(title, top: top, size: 13, bold: true)
    text(description, top: top + 19, size: 10.5)
    text(stack, top: top + 49, size: 9.5, color: accent)
}

context.beginPDFPage(nil)
context.setFillColor(NSColor.white.cgColor)
context.fill(pageBox)
text("Dmitry Nazarov", top: 36, width: 425, size: 29, bold: true)
text("Junior Full-Stack Developer", top: 76, width: 425, size: 15, color: accent)
text("Tampere, Finland  ·  +358 45 345 5050  ·  dima.nazarov22@gmail.com", top: 108, width: 465, size: 10, color: muted)
text("github.com/dmitry-nazarov22  ·  dmitry-nazarov22.github.io/portfolio", top: 125, width: 475, size: 10, color: muted)

// GitHub profile picture for dmitry-nazarov22.
if let image = NSImage(contentsOfFile: "resume/headshot.png"),
   let cgImage = image.cgImage(forProposedRect: nil, context: nil, hints: nil) {
    let rect = CGRect(x: 495, y: pageHeight - 98, width: 58, height: 58)
    context.saveGState()
    context.addEllipse(in: rect)
    context.clip()
    context.draw(cgImage, in: rect)
    context.restoreGState()
}
line(at: 151, color: accent)
text("Final-year IT student at Tampere University of Applied Sciences. Experienced in backend development for a client project and in building full-stack web and cross-platform mobile applications. Seeking a Spring 2027 software development internship.", top: 165, size: 11)

section("Projects", at: 221)
project("FlowLens  |  Backend development & coordination",
        "Developed backend data extraction and AI-assisted mapping for Ingenics AG's material-flow platform. Helped coordinate team work and deployed FlowLens on AWS.",
        "Node.js · Express · React · Docker · AWS", at: 252)
project("FrameScout  |  Cross-platform mobile app",
        "Built a photoshoot planner with shoot management, hourly Open-Meteo forecasts, camera and photo integration, persistent local storage and offline forecast caching.",
        "React Native · TypeScript · Expo Router · AsyncStorage", at: 324)
project("Echo  |  Full-stack social platform",
        "Developed a social platform with authentication, posts, comments and likes. Built REST endpoints backed by PostgreSQL and a responsive React interface.",
        "React · Node.js · Express · PostgreSQL · Passport.js", at: 396)
project("LIFT  |  Team mobile game",
        "Co-developed a warehouse driving game in Godot through pair programming, with primary responsibility for driving mechanics, headlights and sound design.",
        "C# · Godot · Android", at: 468)

section("Technical skills", at: 548)
text("Languages", top: 578, width: 105, size: 10.5, bold: true)
text("TypeScript, JavaScript, Java, Kotlin, Python, C#", x: 150, top: 578, width: 400)
text("Frameworks", top: 597, width: 105, size: 10.5, bold: true)
text("React, React Native, Expo, Node.js, Express, Spring Boot", x: 150, top: 597, width: 400)
text("Data & tools", top: 616, width: 105, size: 10.5, bold: true)
text("PostgreSQL, AsyncStorage, Git, GitHub, GitLab, Docker, AWS", x: 150, top: 616, width: 400)

section("Education", at: 652)
text("Tampere University of Applied Sciences (TAMK)", top: 682, size: 13, bold: true)
text("Bachelor of Business Administration, Information Technology  ·  2024–2027 (expected)", top: 703, size: 10.5)
text("Coursework: Full-stack development, mobile development and software testing.", top: 725, size: 10.5, color: muted)
section("Languages", at: 765)
text("Finnish: native   ·   Russian: native   ·   English: fluent", top: 791, size: 10, color: muted)
context.endPDFPage()
context.closePDF()
