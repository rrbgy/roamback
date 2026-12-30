# roamback

A software project exploring ways to simplify missing pet reporting and coordinate recovery efforts.

## Why

My cat was missing for 8 days. Posting and checking many apps and pages was exhausting while I was also out searching. The information that led me to my cat came from going door to door.

## Problem

Owners have to post, check and update the same report in many separate places.

## Live site

https://rrbgy.github.io/roamback/

## Features

* Report a lost cat with a photo
* Share it with a link
* Update lost or found status
* Neighbors can send sightings
* Printable flyer with a QR code

## Built with

React, Vite, Supabase and GitHub Actions

## Run it locally

In the web folder, run `npm install` and then `npm run dev`.

## Known limits

* Anyone with a link can see the phone number and add sightings
* Status can only be changed from the browser that made the report
* Each new report makes a new link