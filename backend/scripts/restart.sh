#!/bin/bash

supervisorctl restart  mathrixai-gunicorn
systemctl restart nginx
