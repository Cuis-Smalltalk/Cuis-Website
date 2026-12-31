---
permalink: /community/
layout: page
icon: users
window: package-installer
title: Community
description: "Mailing list, monthly meetings and how to contribute."
---

{% include toc.html %}

Cuis has an active community of developers and users. Our main meeting point is the [mailing list](https://lists.cuis.st/mailman/listinfo/cuis-dev). You are welcome in our community! If you use Cuis or are curious about our work, subscribe to the mailing list to ask questions and tell us about your own projects and ideas. Please take a look at [Get help with Cuis]({{ "/documentation/how-to-guides/getting-help" | relative_url }}).

## Monthly meetings

Once a month we get together to show progress on Cuis, discuss ideas, share experiences and learn from each other. Everyone is welcome! Just drop by [meeting.cuis.st](https://meeting.cuis.st) on the **second Monday of the month at <time class="meeting" datetime="{{ site.meeting_time }}">{{ site.meeting_time }} GMT</time>**. And if you missed one, no problem: you can watch them all below.

## Share your ideas

We especially value public discussion of ideas. Do you think we should be doing something in a different way? Git integration? Automatic discovery of remote git repositories? Source code format? Modularization? Any others?

Public discussion of ideas and public sharing of your experiments and sketches is the way to move forward. Your ideas will be enriched by others, and you'll find helping hands.

Keeping them to yourself for too long may mean they never mature. Sharing them privately only with project maintainers may not give the result you expect. We will pay more attention and give deeper consideration to public discussion than to private discussion. Why? Because public discussion will benefit the whole community and project, while private discussion will most likely only benefit you. So, please, don't be shy and help others by engaging in public discussion of ideas.

## Contributing to Cuis

For the recommended way of handling your own projects based on Cuis, please read [Packages, ChangeSets and Git]({{ "/documentation/explanation/packages-changesets-and-git" | relative_url }}), about developing packages for Cuis, and [Keep a project in Git]({{ "/documentation/how-to-guides/keep-a-project-in-git" | relative_url }}). While Cuis should work equally well with any file-based DVCS, we encourage the use of Git and GitHub.

To contribute code to the base image, use the tools included in Cuis, such as the ChangeSorter and the ChangeList to [prepare ChangeSets and save them to file]({{ "/documentation/how-to-guides/contribute-a-change-to-cuis" | relative_url }}). Send the files as attachments to a message describing them to our mailing list, so we all can review and discuss. We prefer this over git pull requests for changes to the base image. For changes to existing packages, or contribution of new packages, pull requests are OK.

Please use an image with all relevant packages already loaded, using updated versions, especially of any affected packages. This will ensure we don't break them while we evolve Cuis.

For some ideas on how you can help Cuis, see [Helping Cuis](https://github.com/Cuis-Smalltalk/Cuis-Smalltalk-Dev/wiki/Helping-Cuis). You can contribute your own too.

Any contribution must be under the [MIT License](https://github.com/Cuis-Smalltalk/Cuis-Smalltalk-Dev/blob/master/LICENSE). By contributing, you agree to the [Developer Certificate of Origin](https://github.com/Cuis-Smalltalk/Cuis-Smalltalk-Dev/blob/master/DCO), a simple statement that you have the legal right to make the contribution.

<div class="note" markdown="1">
<svg class="icon"><use href="{{ "/assets/icons.svg#users" | relative_url | cache_bust }}"></use></svg>

See who has been contributing to Cuis in the last months on the [Contributors]({{ "/community/contributors" | relative_url }}) page.
</div>

## Archives and source code

<div class="note" markdown="1">
<svg class="icon"><use href="{{ "/assets/icons.svg#history" | relative_url | cache_bust }}"></use></svg>

You can browse the [archives](https://lists.cuis.st/mailman/archives/cuis-dev/) for a glimpse of previous discussions. Before April 2019, we used cuis-dev@cuis-smalltalk.org: [zip with messages](https://github.com/Cuis-Smalltalk/Cuis-Smalltalk-Dev/blob/master/Documentation/MailList/cuis-dev_cuis-smalltalk.org.txt.zip). Before April 2016, we used cuis@jvuletich.org: [archives](http://jvuletich.org/mailman/listinfo/cuis_jvuletich.org).
</div>

<div class="note" markdown="1">
<svg class="icon"><use href="{{ "/assets/icons.svg#package" | relative_url | cache_bust }}"></use></svg>

Cuis is maintained on its [main GitHub repo](https://github.com/Cuis-Smalltalk/Cuis-Smalltalk-Dev). All source code, the issue tracker and documentation are held there. The latest changes to Cuis Smalltalk can be browsed in the [Core updates commits](https://github.com/Cuis-Smalltalk/Cuis-Smalltalk-Dev/commits/master/CoreUpdates).
</div>

## Past meetings

{% assign pastMeetings = site.data.past-meetings | sort: 'date' | reverse %}
{% include videos.html videos=pastMeetings %}
