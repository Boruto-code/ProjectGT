function hsvToRgb(h) {
    let s = 1
    let v = 1
    let i = Math.floor(h * 6)
    let f = h * 6 - i
    let p = v * (1 - s)
    let q = v * (1 - f * s)
    let t = v * (1 - (1 - f) * s)
    let r, g, b

    switch (i % 6) {
        case 0: r = v; g = t; b = p; break;
        case 1: r = q; g = v; b = p; break;
        case 2: r = p; g = v; b = t; break;
        case 3: r = p; g = q; b = v; break;
        case 4: r = t; g = p; b = v; break;
        case 5: r = v; g = p; b = q; break;
    }

    return (Math.round(r * 255) << 16) | (Math.round(g * 255) << 8) | Math.round(b * 255)
}
function rainbowText(str) {
    let result = Text.of("")
    let time = Date.now() / 3000

    for (let i = 0; i < str.length; i++) {
        let hue = (time + i * 0.08) % 1
        let color = hsvToRgb(hue)

        result.append(Text.of(str[i]).color(color))
    }

    return result
}

ItemEvents.tooltip(event => {
    event.add("kubejs:dimensional_teleporter", "右键传送超平坦维度")

    event.addAdvanced("kubejs:supracausal_mainframe", (item, advanced, text) => {
        text.add(1, Text.of("§7宇宙的过去，在眼前展开"))
        text.add(2, rainbowText("MAX级电路"))
    })
    event.addAdvanced("kubejs:supracausal_computer", (item, advanced, text) => {
        text.add(1, Text.of("§7宇宙将为你闪烁"))
        text.add(2, Text.white("OpV级电路"))
    })
    event.addAdvanced("kubejs:supracausal_assembly", (item, advanced, text) => {
        text.add(1, Text.of("§7重现原初的世界"))
        text.add(2, Text.white("UXV级电路"))
    })
    event.addAdvanced("kubejs:supracausal_processor", (item, advanced, text) => {
        text.add(1, Text.of("§7涌现宇宙的法则"))
        text.add(2, Text.white("UIV级电路"))
    })
    event.addAdvanced("kubejs:cosmic_mainframe", (item, advanced, text) => {
        text.add(1, Text.of("§7演算银河"))
        text.add(2, Text.darkPurple("OpV级电路"))
    })
    event.addAdvanced("kubejs:cosmic_computer", (item, advanced, text) => {
        text.add(1, Text.of("§7密度趋近于奇点"))
        text.add(2, Text.darkPurple("UXV级电路"))
    })
    event.addAdvanced("kubejs:cosmic_assembly", (item, advanced, text) => {
        text.add(1, Text.of("§7压缩星海"))
        text.add(2, Text.darkPurple("UIV级电路"))
    })
    event.addAdvanced("kubejs:cosmic_processor", (item, advanced, text) => {
        text.add(1, Text.of("§7手握星辰"))
        text.add(2, Text.darkPurple("UEV级电路"))
    })
    event.addAdvanced("kubejs:exotic_mainframe", (item, advanced, text) => {
        text.add(1, Text.of("§7虚拟现实"))
        text.add(2, Text.lightPurple("UXV级电路"))
    })
    event.addAdvanced("kubejs:exotic_computer", (item, advanced, text) => {
        text.add(1, Text.of("§7矩阵计算"))
        text.add(2, Text.lightPurple("UIV级电路"))
    })
    event.addAdvanced("kubejs:exotic_assembly", (item, advanced, text) => {
        text.add(1, Text.of("§7随机游走"))
        text.add(2, Text.lightPurple("UEV级电路"))
    })
    event.addAdvanced("kubejs:exotic_processor", (item, advanced, text) => {
        text.add(1, Text.of("§7强磁半导体电路"))
        text.add(2, Text.lightPurple("UHV级电路"))
    })
    event.addAdvanced("kubejs:optical_mainframe", (item, advanced, text) => {
        text.add(1, Text.of("§7计算速度趋近光速"))
        text.add(2, Text.gold("UIV级电路"))
    })
    event.addAdvanced("kubejs:optical_computer", (item, advanced, text) => {
        text.add(1, Text.of("§7超大规模计算机"))
        text.add(2, Text.gold("UEV级电路"))
    })
    event.addAdvanced("kubejs:optical_assembly", (item, advanced, text) => {
        text.add(1, Text.of("§7光子涌流"))
        text.add(2, Text.gold("UHV级电路"))
    })
    event.addAdvanced("kubejs:optical_processor", (item, advanced, text) => {
        text.add(1, Text.of("§7超高效光子载运"))
        text.add(2, Text.gold("UV级电路"))
    })
    event.addAdvanced("kubejs:bioware_mainframe", (item, advanced, text) => {
        text.add(1, Text.of("§7菌群意识网络"))
        text.add(2, Text.darkGreen("UEV级电路"))
    })
    event.addAdvanced("kubejs:bioware_computer", (item, advanced, text) => {
        text.add(1, Text.of("§7金属之间布满了黏菌"))
        text.add(2, Text.darkGreen("UHV级电路"))
    })
    event.addAdvanced("kubejs:bioware_assembly", (item, advanced, text) => {
        text.add(1, Text.of("§7似乎能听到窃窃私语"))
        text.add(2, Text.darkGreen("UV级电路"))
    })
    event.addAdvanced("kubejs:bioware_processor", (item, advanced, text) => {
        text.add(1, Text.of("§7粘稠的有机浆液附着于表面"))
        text.add(2, Text.darkGreen("ZPM级电路"))
    })

    event.addAdvanced("mekanism:basic_control_circuit", (item, advanced, text) => {
        text.add(1, Text.of("§7让一块石头学会思考"))
        text.add(2, Text.white("ULV级电路"))
    })
    event.addAdvanced("mekanism:advanced_control_circuit", (item, advanced, text) => {
        text.add(1, Text.of("§7更加优秀的处理器"))
        text.add(2, Text.white("LV级电路"))
    })
    event.addAdvanced("mekanism:elite_control_circuit", (item, advanced, text) => {
        text.add(1, Text.of("§7再精密一点"))
        text.add(2, Text.white("HV级电路"))
    })
    event.addAdvanced("mekanism:ultimate_control_circuit", (item, advanced, text) => {
        text.add(1, Text.of("§7超级计算机？"))
        text.add(2, Text.white("EV级电路"))
    })
})