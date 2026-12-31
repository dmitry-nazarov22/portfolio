import AppKit
import CoreGraphics
import CoreText
import Foundation

// Run from the repository root with:
// swift resume/generate.swift public/documents/CV-NAZAROV-DMITRY.pdf
let output = CommandLine.arguments.dropFirst().first ?? "public/documents/CV-NAZAROV-DMITRY.pdf"
let w: CGFloat = 595.276
let h: CGFloat = 841.89
var box = CGRect(x: 0, y: 0, width: w, height: h)
guard let pdf = CGContext(consumer: CGDataConsumer(url: URL(fileURLWithPath: output) as CFURL)!, mediaBox: &box, nil) else {
    fatalError("Could not create PDF")
}

func rgb(_ hex: UInt32) -> NSColor {
    NSColor(srgbRed: CGFloat((hex >> 16) & 255) / 255,
            green: CGFloat((hex >> 8) & 255) / 255,
            blue: CGFloat(hex & 255) / 255, alpha: 1)
}
// Warm charcoal and muted bronze sampled from the portrait's palette.
let charcoal = rgb(0x181615)
let accent = rgb(0x785643)
let highlight = rgb(0xD5B69E)
let sidebar = rgb(0xEAE3DB)
let paper = rgb(0xFAF7F2)
let ink = rgb(0x211D1A)
let rule = rgb(0xD0BFB1)
let white = NSColor.white

func rect(_ x: CGFloat, _ top: CGFloat, _ width: CGFloat, _ height: CGFloat, _ color: NSColor) {
    pdf.setFillColor(color.cgColor)
    pdf.fill(CGRect(x: x, y: h - top - height, width: width, height: height))
}

@discardableResult
func text(_ value: String, x: CGFloat, top: CGFloat, width: CGFloat,
          size: CGFloat = 10, bold: Bool = false, color: NSColor = ink,
          spacing: CGFloat = 2) -> CGFloat {
    let font = NSFont(name: bold ? "Arial-BoldMT" : "ArialMT", size: size)
        ?? NSFont.systemFont(ofSize: size, weight: bold ? .bold : .regular)
    let paragraph = NSMutableParagraphStyle()
    paragraph.lineSpacing = spacing
    let a = NSAttributedString(string: value, attributes: [.font: font, .foregroundColor: color, .paragraphStyle: paragraph])
    let setter = CTFramesetterCreateWithAttributedString(a)
    let fit = CTFramesetterSuggestFrameSizeWithConstraints(setter, CFRange(location: 0, length: 0), nil, CGSize(width: width, height: 1000), nil)
    let height = ceil(fit.height) + 2
    let bounds = CGRect(x: x, y: h - top - height, width: width, height: height)
    let frame = CTFramesetterCreateFrame(setter, CFRange(location: 0, length: 0), CGPath(rect: bounds, transform: nil), nil)
    CTFrameDraw(frame, pdf)
    return height
}

func heading(_ name: String, x: CGFloat, top: CGFloat, width: CGFloat) {
    text(name.uppercased(), x: x, top: top, width: width, size: 9.5, bold: true, color: accent)
    rect(x, top + 16, width, 0.65, rule)
}

func link(_ label: String, url: String, x: CGFloat, top: CGFloat, color: NSColor) {
    let font = NSFont(name: "ArialMT", size: 9.5)!
    let width = (label as NSString).size(withAttributes: [.font: font]).width + 2
    text(label, x: x, top: top, width: width + 5, size: 9.5, color: color)
    if let target = URL(string: url) {
        pdf.setURL(target as CFURL, for: CGRect(x: x, y: h - top - 13, width: width, height: 13))
    }
}

pdf.beginPDFPage(nil)
rect(0, 0, w, h, paper)
rect(0, 175, 193, h - 175, sidebar)
rect(0, 0, w, 175, charcoal)
rect(0, 0, 7, 175, accent)
text("DMITRY NAZAROV", x: 35, top: 24, width: 410, size: 27, bold: true, color: white)
text("JUNIOR FULL-STACK & MOBILE DEVELOPER", x: 35, top: 67, width: 410, size: 11, bold: true, color: highlight)
text("Final-year IT student at TAMK, graduating in 2027. Building backend services, web applications and cross-platform mobile apps. Seeking a Spring 2027 software development internship.",
     x: 35, top: 96, width: 410, size: 10, color: white)
link("Portfolio", url: "https://dmitry-nazarov22.github.io/portfolio/", x: 35, top: 148, color: white)
link("GitHub", url: "https://github.com/dmitry-nazarov22", x: 104, top: 148, color: white)
link("LinkedIn", url: "https://linkedin.com/in/dmitry-nazarov-85b2a9348", x: 164, top: 148, color: white)

if let image = NSImage(contentsOfFile: "resume/headshot.png"),
   let cg = image.cgImage(forProposedRect: nil, context: nil, hints: nil) {
    let circle = CGRect(x: 470, y: h - 118, width: 86, height: 86)
    pdf.saveGState()
    pdf.addEllipse(in: circle)
    pdf.clip()
    pdf.draw(cg, in: circle)
    pdf.restoreGState()
}

let sx: CGFloat = 26
let sw: CGFloat = 143
heading("Contact", x: sx, top: 196, width: sw)
text("Tampere, Finland", x: sx, top: 226, width: sw)
link("dima.nazarov22@gmail.com", url: "mailto:dima.nazarov22@gmail.com", x: sx, top: 244, color: accent)
link("+358 45 345 5050", url: "tel:+358453455050", x: sx, top: 262, color: accent)

heading("Core skills", x: sx, top: 302, width: sw)
func skill(_ title: String, _ details: String, at top: CGFloat) {
    text(title, x: sx, top: top, width: sw, size: 10, bold: true)
    text(details, x: sx, top: top + 16, width: sw, size: 9.7)
}
skill("Web & mobile", "React, React Native\nJavaScript, TypeScript\nHTML, CSS", at: 325)
skill("Backend", "Java, Spring Boot\nNode.js, Express\nREST APIs", at: 396)
skill("Data & security", "PostgreSQL, MySQL\nPassport.js, bcrypt", at: 467)
skill("Tools & testing", "Git, GitHub, GitLab, Docker\nAWS, JUnit, Jest, Supertest", at: 526)
heading("Also worked with", x: sx, top: 612, width: sw)
text("Kotlin, Swift, C#, .NET\nPython, JavaFX", x: sx, top: 638, width: sw, size: 9.7)
heading("Languages", x: sx, top: 704, width: sw)
text("Finnish - native\nEnglish - fluent\nRussian - native", x: sx, top: 730, width: sw, size: 9.7)

let mx: CGFloat = 216
let mw: CGFloat = 346
heading("Selected projects", x: mx, top: 196, width: mw)
func project(_ title: String, _ stack: String, _ description: String,
             links: [(String, String)], at top: CGFloat) -> CGFloat {
    text(title, x: mx, top: top, width: mw, size: 12, bold: true)
    text(stack, x: mx, top: top + 18, width: mw, size: 9.3, bold: true, color: accent)
    let bodyHeight = text(description, x: mx, top: top + 36, width: mw, size: 10)
    let linkTop = top + 38 + bodyHeight + 3
    var lx = mx
    for (label, url) in links {
        link(label, url: url, x: lx, top: linkTop, color: accent)
        lx += (label as NSString).size(withAttributes: [.font: NSFont(name: "ArialMT", size: 9.5)!]).width + 20
    }
    return linkTop + 23
}
var y: CGFloat = 222
y = project("FlowLens | Material flow analysis", "Node.js / Express / React / Docker / AWS",
            "Developed backend data extraction and AI-assisted mapping for Ingenics AG's material-flow platform. Helped coordinate team work and deployed FlowLens on AWS.",
            links: [("GitLab", "https://gitlab.lrz.de/blueprint/blueprint"), ("Live demo", "http://16.16.194.88/")], at: y)
y = project("FrameScout | Cross-platform mobile app", "React Native / TypeScript / Expo Router / AsyncStorage",
            "Built a photoshoot planner with shoot management, hourly Open-Meteo forecasts, camera and photo integration, persistent local storage and offline forecast caching.",
            links: [("Code", "https://github.com/dmitry-nazarov22/framescout")], at: y)
y = project("Echo | Full-stack social platform", "React / Node.js / Express / PostgreSQL",
            "Developed a social platform with authentication, posts, comments and likes. Built REST endpoints backed by PostgreSQL and a responsive React interface.",
            links: [("Code", "https://github.com/dmitry-nazarov22/echo-fullstack-blog"), ("Live demo", "https://echo-fullstack-blog-app.onrender.com/")], at: y)
y = project("LIFT | Team mobile game", "C# / Godot / Android",
            "Co-developed a warehouse driving game in Godot through pair programming, with primary responsibility for driving mechanics, headlights and sound design.",
            links: [("Code", "https://github.com/TeamGGames/L-I-F-T")], at: y)
heading("Education", x: mx, top: y, width: mw)
text("Tampere University of Applied Sciences", x: mx, top: y + 26, width: mw, size: 11.5, bold: true)
text("Bachelor of Business Administration, Information Technology", x: mx, top: y + 44, width: mw, size: 10)
text("2024 - present  |  Expected graduation: 2027", x: mx, top: y + 64, width: mw, size: 9.5, bold: true, color: accent)
text("Coursework: Full-stack development, mobile development and software testing.", x: mx, top: y + 86, width: mw, size: 10)
print("Education starts at", y, "points")
pdf.endPDFPage()
pdf.closePDF()
