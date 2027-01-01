## Introduction

SongDrive is a tool for musicians performing songs on a regular basis. It was created to build a self-maintainable song database with a clean presentation of songs for different use cases, e.g.:

- quickly finding songs to play spontaneously
- transposing songs and export songsheets as PDF
- creating setlists with minimal effort and provide custom keys for songs
- presenting setlists in different modes for the artist as well as for the audience

### Features

SongDrive ships with a lot of features supporting artists in preparation of or during a gig:

- create, edit and delete songs and setlists
- viewport optimized fullscreen view for a single song  (no scrolling required, but at least a 10 inch screen recommended)
- switch song language if the song is available in multiple languages
- realtime fulltext search for songs and setlists and filter lists by tags, key, language and more
- transpose songs and save a custom song key per setlist
- rearrange songs in setlists with drag and drop
- add slides with custom text to setlists, e.g. for announcements or readings
- create private setlists that are only visible to you
- viewport optimized presentation view for setlists, with synchronization and remote control of other devices
- export songs, setlists and songsheets as PDF, plain text and formats for SongBeamer, OpenLP and OpenLyrics
- report the songs of a setlist to CCLI
- keyboard shortcuts for navigation and action buttons

SongDrive is in active development, there are more features to come. Check out what's planned in the [public repository on GitHub](https://github.com/devmount/SongDrive/issues?q=is%3Aissue+is%3Aopen+label%3Afeature).

### Contributions

Feedback and contributions are very welcome! You can help by reporting bugs, suggesting improvements or directly contribute to the code base or this documentation. You'll find details in the [contribution guidelines on GitHub](https://github.com/devmount/SongDrive/blob/main/.github/CONTRIBUTING.md).

## Get started

If you want to get to know SongDrive by being part of an existing SongDrive installation, you first need an invitation from an administrator. They can send you an invitation link where you register a new user account with a name, email address and password. As soon as you're registered, you can sign in and start using SongDrive according to the privileges of your assigned role.

### Requirements

To use SongDrive, the following requirements should be met:

- Modern browser (SongDrive works best in Firefox, Opera and Chrome)
- Internet connection when starting SongDrive
- Device with a screen of at least 10" and FHD resolution (recommended)

SongDrive is fully responsive and will work on smaller screens too, but some features (like the presentation mode) are especially designed for showing the full song to avoid the need for scrolling while performing the song. This works best on bigger screens.

### Installation

SongDrive is Open Source software and totally meant to be self-hosted. If you like to use SongDrive on your own server, please refer to the installation instructions in the [README](https://github.com/devmount/SongDrive/blob/main/README.md) for frontend and backend.

## User roles

SongDrive has a user role and rights administration. The following roles are implemented:

- **A**dministrator
- **E**ditor
- **P**erformer
- **R**eader

These roles have the following privileges:

| A | E | P | R |                                                    |
|---|---|---|---|----------------------------------------------------|
|   | x | x | x | see dashboard, song list and setlist list          |
|   | x | x | x | see single songs (present, transpose, export)      |
|   | x | x | x | see single setlists (present, copy, export)        |
|   | x | x | x | create private setlists                            |
|   | x | x |   | create public setlists                             |
|   | x | x | x | edit, synchronize and delete own setlists          |
|   | x | x |   | edit and synchronize public setlists               |
|   | x |   |   | delete setlists of other users                     |
|   | x |   |   | create, edit and delete songs                      |
| x |   |   |   | manage users (invitations, roles, password resets) |

A user can have multiple roles. The *administrator* role only covers user management, which takes place in the Amberbase user manager. To work with songs and setlists in SongDrive, administrators need one of the other roles in addition.

Private setlists are only visible to the user who created them, regardless of the role. The available song tags and song languages are predefined and can't be changed in SongDrive.

## Usage

SongDrive provides a main menu on the left (mobile on the right) to navigate to all main pages like the dashboard, the overview of all songs and setlists, the user's profile page as well as the overview of shortcuts and this documentation.

### Dashboard

The [Dashboard](/) is the landing page, which gives important information of SongDrive at first glance in different widgets, e.g.:

- featured numbers about available and performed songs, setlists and song languages
- recently scheduled setlists
- most popular songs (based on number of setlists containing this song) in general and per year

It also provides useful tools like shuffling the song list and charts about the number of songs performed per year or the number of setlists performed per day of week.

### Songs

The [Songs](/songs) menu item provides a list of all songs available in SongDrive. A list navigation is available on top as well as the possibility to sort the list by clicking on the column headers. It can also be filtered in realtime by search query (title, subtitle and full text), authors, tag, language, year or key.

Clicking on a song opens the song view which shows lyrics, chords and a toolbar on top, providing the following features (depending on your role and screen size, some of them can be found in the menu at the end of the toolbar):

- *Language*: Shows buttons for all languages, where a translation of the current song exists. Each language is a separate song, that can be assigned to each other in the edit dialog.
- *Key*: Transpose the song up and down or reset to the original key.
- *Chords*: Hide and show chords. If chords are shown, the song is set in a monospaced font to properly align chords and lyrics. If chords are hidden, the lyrics are shown in a larger sans-serif font. This option also affects the presentation view and the plain text and PDF exports.
- *Present*: Opens the song in presentation mode, which is viewport optimized. It maximizes the font size while still showing the whole song to prevent the need for scrolling while playing the song. The screen is kept awake during the presentation, if your browser supports it.
- *Download*: Export the song in one of these formats:
  - *Plain text file [.txt]*: Lyrics and chords in the current key
  - *OpenLyrics file [.xml]*: [OpenLyrics](https://docs.openlyrics.org) format with chords in the original key
  - *SongBeamer file [.sng]*: Lyrics only, also readable by OpenLP
  - *PDF file [.pdf]*: Song sheet with lyrics and chords in the current key
- *Edit*: Opens the edit dialog to update the song data.
- *Duplicate*: Opens the new song dialog and prefills it with the current song data.
- *Delete*: Deletes the current song. This cannot be undone.

If you open a song from a setlist, it is shown in the key set for this setlist. You can also navigate to the previous and next song of the setlist from there.

Besides the song text, you can add further information like authors, publisher or a YouTube ID in the edit dialog. The *CCLI* number and the *License type* are used for the CCLI report of setlists: Set the license type to *Public domain* for songs that don't have to be reported.

#### Song Syntax

If you have the *editor* role at least, you can add new songs with the corresponding button (+) at the *Songs* menu item. To add or edit a song, you have to provide the song text and the chords in SongDrive's simple song syntax format.

The notation of song content and chords follows this simple rule: What you type is what you get. Just add the **lyric lines with the corresponding chords above the exact syllable**. An exact alignment is possible as SongDrive uses a monospaced font to show lyrics and chords. Add **two whitespaces** at the end of each chord line for them to be correctly recognized by the system as chord lines.

In addition to lyrics and chords, you can label the different song parts using markers. A marker starts with **two dashes followed by a letter**, indicating the song part (i.e. *c* for *chorus*). The following table shows all available markers:

| Marker | Description |
| ------ | ----------- |
| `--v`  | verse       |
| `--p`  | pre-chorus  |
| `--c`  | chorus      |
| `--b`  | bridge      |
| `--i`  | intro       |
| `--m`  | mitro       |
| `--o`  | outro       |

You can add a number to each song part to enumerate them, i.e. `--v1` and `--v2` for two different verses. The numbers are only shown for verses but can be applied to every other song part marker too. Markers should always be preceded by a line break.

Example with three different song parts:

```songdrive
--v
  G          C  
This is the verse text
 D        G  
Just an example text

--c
  D           C  
This is the chorus text
 D        C      G  
Just an example text

--b
  Em  
This is the bridge text
 C        D  
Just an example text
```

Real world example with two verses:

```songdrive
--v1
  G       G7        C        G  
Amazing grace how sweet the sound
               G7         D D7  
That saved a wretch like me
  G         G7       C      G  
I once was lost but now am found
      Em       D     G  
Was blind but now I see

--v2
        G         G7        C        G  
'Twas grace that taught my heart to fear
              G7      D    D7  
And grace my fears relieved
      G       G7        C      G  
How precious did that grace appear
     Em     D       G  
The hour I first believed
```

> **TIP**  
> Try to provide a chord line for each line of text (don't skip chord lines for parts with the same chords, i.e. the second verse), as the goal is to make it as easy as possible for the song performer to play the song.

And that's it - having this simple easy-to-read song syntax in mind you are now ready to add your own songs to SongDrive.

### Setlists

The [Setlists](/setlists) menu item provides a list of all setlists available in SongDrive. A list navigation is available on top as well as the possibility to sort the list by clicking on the column headers. It can also be filtered in realtime by sync status, date, visibility, title, creator or number of songs.

Clicking on a setlist opens the setlist view which shows the actual list of songs and slides and a toolbar on top, providing the following features (depending on your role and screen size, some of them can be found in the menu at the end of the toolbar):

- *Sync*: Enables presentation synchronization, see the section *Presentation and synchronization* below.
- *Chords*: Hide and show chords in the presentation view and in exported songsheets.
- *Present*: Opens the setlist in presentation mode.
- *Open*: Opens the setlist in a new browser tab.
- *Copy*: Copy the list of songs to the clipboard as plain text, formatted as [Markdown](https://daringfireball.net/projects/markdown/) or formatted for [Slack](https://get.slack.help/hc/en-us/articles/202288908-Format-your-messages).
- *Download*: Export the setlist in one of these formats:
  - *List as PDF* or *List as TXT*: The list of songs with their keys
  - *Sheets as PDF* or *Sheets as TXT*: The songsheets of all songs in a single file. The PDF starts each song on a new page.
  - *OpenLP Service [.osz]*: A service file to be opened with [OpenLP](https://openlp.org)
- *Edit*: Opens the edit dialog to update the setlist data.
- *Duplicate*: Opens the new setlist dialog and prefills it with the current setlist data.
- *Add Slide*: Adds a slide with custom text to the setlist.
- *CCLI Report*: Opens the CCLI reporting website in a new tab with all songs of this setlist that have a CCLI number and are not public domain. Only available if there is at least one such song.
- *Delete*: Deletes the current setlist. This cannot be undone.

Songs and slides can be rearranged with drag and drop and the key of each song can be changed directly in the list. These changes are saved immediately and only affect this setlist, not the original song.

#### Visibility

When creating or editing a setlist, you can choose its visibility. *Public* setlists are visible to all users and can be edited by all editors and performers. *Private* setlists are only visible to you and are marked with a lock. With the *reader* role, you can only create private setlists.

#### Slides

In addition to songs, setlists can contain slides with a title and plain text, e.g. for announcements, readings or breaks. You can add them in the setlist view or in the edit dialog and move them to the desired position. To edit a slide, just click on it. Slides are only shown in the presentation, they are not part of copied lists and exports.

#### Presentation and synchronization

The presentation mode is viewport optimized. It maximizes the font size while still showing one whole song or slide at a time to prevent the need for scrolling while playing the song. You can navigate with the arrow keys or the buttons at the bottom. The toolbar also shows the current time and allows you to hide the content, invert the colors and toggle the chords. The screen is kept awake during the presentation, if your browser supports it.

To synchronize the presentation on multiple devices or browser tabs:

- First, enable *Sync* in the toolbar of the setlist view.
- Then start the presentation on all devices.
- Finally, enable synchronization in the presentation toolbar on every device that should follow. Leave it disabled on the device that is in control.

The following devices now automatically show the same song or slide as the controlling device. To control them further, hover over the toolbar on the controlling device: The *Remote Control* lets you hide the content, invert the colors and toggle the chords on all synchronized devices, without changing your own view. This way you can play with chords while your audience only sees the lyrics.

### Account

To protect the data in SongDrive, users have to authenticate themselves to access songs, setlists and more. New users are onboarded by an administrator, who sends an invitation link to register a user account. As soon as you're registered, you can use the *Sign In* form on the login page. Uncheck *Stay logged in* on shared devices.

If you forgot your password, use the link on the login page to ask an administrator for a password reset link. This link leads you to a page where you can set a new password.

When signed in, you have access to your profile page. It can be found by clicking [on your name](/profile) in the main menu and provides the following:

- your name, role and email address
- the number of setlists you created and songs you have performed (the sum of all songs on your setlists)
- *Appearance*: Set the language and the color scheme (auto, dark or light) of SongDrive. These settings are saved in your current browser only.
- *Change Password*: Set a new password with at least 8 characters. You need your current password to confirm.

To update your other profile information, visit the [Amberbase user manager](/amber/ui/userprofile).

### Info

The info section in the main menu provides useful general information. The [Shortcuts page](/shortcuts) shows available hotkeys on different views in SongDrive, e.g. for navigation, search or several actions. The [Documentation page](/documentation) gives a detailed overview of SongDrive, its usage and its functions. It also provides the link to the official [GitHub repository](https://github.com/devmount/SongDrive), where SongDrive can be downloaded and contributed to.
