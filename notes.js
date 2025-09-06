import chalk from 'chalk'
import fs from 'fs'

function loadNotes() {
    try {
        return JSON.parse((fs.readFileSync('notes.json')).toString())
    } catch (e) {
        return []
    }
}

function saveNotes(note) {
    fs.writeFileSync('notes.json', JSON.stringify(note))
}


function addNote(title, body) {
    const note = loadNotes()
    
    const duplicateNote = note.filter((singularNote) => singularNote.title === title)
    
    if (duplicateNote.length === 0) {
        note.push({
            title: title,
            body: body
        })
        
        saveNotes(note)

        console.log(chalk.bgGreen('Note added!'))
    } else {
        console.log(chalk.bgRed('Note title taken!'))
    }
}

function removeNote(title) {
    const note = loadNotes()

    const tobeKeptNote = note.filter((singularNote) => singularNote.title !== title)

    if (note.length > tobeKeptNote.length) {
        saveNotes(tobeKeptNote)
        console.log(chalk.bgGreen('Note removed!'))
    } else {
        console.log(chalk.bgRed('No note found!'))
    }
}

function readNote(title) {
    const note = loadNotes()

    var foundNote = note.find((singularNote) => singularNote.title === title)
    
    if (foundNote) {
        console.log(chalk.bgBlue(title + ':'))        
        console.log(foundNote.body)
    } else {
        console.log(chalk.bgRed('No note found!'))
    }
}

function listNodes() {
    const note = loadNotes()

    console.log(chalk.bgBlue('Your notes:'))
    note.forEach((singularNote) => console.log(singularNote.title));
}


export default {addNote, removeNote, readNote ,listNodes}

// const data = JSON.parse((fs.readFileSync('data.json')).toString())
// data.name = "Ahmed"
// data.country = "Germany"
// data.age = "50"
// fs.writeFileSync('data.json', "\n\n" + JSON.stringify(data))